import { SpFormatterContextValue } from "./types";
import { getGlobalWindow } from "./helpers";
import { getFieldMetaData } from "./getFieldMetaData";
import { resolveCurrentField } from "./resolveCurrentField";
import { resolveFieldValue } from "./resolveFieldValue";
import { spFunctions } from "./spFunctions";
import { addDateValues, compareValues, resolveNow } from "./dateValues";


// Static token handlers: avoids repeated string comparisons
const staticTokens: Record<string, (ctx: SpFormatterContextValue) => any> = {
  "@now": (ctx) => resolveNow(ctx),
  "@me": (ctx) => ctx.me ?? "",
  "@currentWeb": (ctx) => ctx.currentWeb ?? "",
  "@rowIndex": (ctx) => ctx.rowIndex,
  "@currentField": (ctx) => resolveCurrentField(ctx),
  "true": () => true,
  "false": () => false,
  "@window": (ctx) => ctx.window ?? getGlobalWindow()
};

// Sanitize result to prevent [object X] appearing in output
// function sanitizeResult(result: any): any {
//   if (result == null) return "";
//   // Check for problematic string representations
//   const str = String(result);
//   if (str.startsWith('[object ')) {
//     console.warn('[evalExpression] Problematic result:', { result, str });
//     return "";
//   }
//   return result;
// }

// ========== Expression Evaluator ==========
// Compiled expressions: an expression is evaluated for every cell on every render, parsing it once is enough
const COMPILED_CACHE_LIMIT = 2000;
const compiledCache = new Map<string, (ctx: SpFormatterContextValue) => any>();

function getCompiledExpr(expr: string): (ctx: SpFormatterContextValue) => any {
  let fn = compiledCache.get(expr);

  if (!fn) {
    fn = compileExpr(expr);

    if (compiledCache.size >= COMPILED_CACHE_LIMIT) compiledCache.clear();
    compiledCache.set(expr, fn);
  }

  return fn;
}

export function evalExpression(expr: string, ctx: SpFormatterContextValue): any {
  const result = getCompiledExpr(expr)(ctx);
  // Null-safety: 0 and false are valid results (e.g. "=[$Count] * 0", "=[$A] == [$B]")
  if (result === null || result === undefined || (typeof result === 'number' && isNaN(result))) return '';
  return result;
}

function compileExpr(expr: string): (ctx: SpFormatterContextValue) => any {
  const tokens = tokenize(expr);
  let pos = 0;

  function parse(): any {
    return parseTernary();
  }

  function parseTernary(): any {
    let left = parseOr();
    if (tokens[pos] === "?") {
      pos++;
      const t = parseTernary();
      if (tokens[pos] === ":") pos++;
      const f = parseTernary();
      return (ctx: SpFormatterContextValue) => left(ctx) ? t(ctx) : f(ctx);
    }
    return left;
  }

  function parseOr(): any {
    let left = parseAnd();
    while (tokens[pos] === "||") {
      pos++;
      const right = parseAnd();
      const l = left;
      left = (ctx: SpFormatterContextValue) => l(ctx) || right(ctx);
    }
    return left;
  }

  function parseAnd(): any {
    let left = parseEquality();
    while (tokens[pos] === "&&") {
      pos++;
      const right = parseEquality();
      const l = left;
      left = (ctx: SpFormatterContextValue) => l(ctx) && right(ctx);
    }
    return left;
  }

  function parseEquality(): any {
    let left = parseComparison();
    while (tokens[pos] === "==" || tokens[pos] === "!=") {
      const op = tokens[pos++];
      const right = parseComparison();
      const l = left;
      // SharePoint treats null/undefined as equal to empty string
      const isEmptyValue = (v: any) => v === null || v === undefined || v === '';
      left = op === "==" 
        ? (ctx: SpFormatterContextValue) => {
            const lv = l(ctx), rv = right(ctx);
            // Both empty → equal
            if (isEmptyValue(lv) && isEmptyValue(rv)) return true;
            return lv == rv;
          }
        : (ctx: SpFormatterContextValue) => {
            const lv = l(ctx), rv = right(ctx);
            // Both empty → not unequal
            if (isEmptyValue(lv) && isEmptyValue(rv)) return false;
            return lv != rv;
          };
    }
    return left;
  }

  function parseComparison(): any {
    let left = parseAdditive();
    while (["<", ">", "<=", ">="].includes(tokens[pos])) {
      const op = tokens[pos++];
      const right = parseAdditive();
      const l = left;
      // dates (Date / ISO string) are compared as numbers like SharePoint
      left = (ctx: SpFormatterContextValue) => compareValues(op as "<" | ">" | "<=" | ">=", l(ctx), right(ctx));
    }
    return left;
  }

  function parseAdditive(): any {
    let left = parseMultiplicative();
    while (tokens[pos] === "+" || tokens[pos] === "-") {
      const op = tokens[pos++];
      const right = parseMultiplicative();
      const l = left;
      left = op === "+"
        ? (ctx: SpFormatterContextValue) => { 
            const a = l(ctx), b = right(ctx);
            // Date + number (e.g. @now + 86400000)
            const dateSum = addDateValues(a, b);
            if (dateSum !== undefined) return dateSum;
            // Null/undefined safety
            if (a == null && b == null) return "";
            if (a == null) return typeof b === "object" ? (JSON.stringify(b) ?? "") : b;
            if (b == null) return typeof a === "object" ? (JSON.stringify(a) ?? "") : a;
            // String/object concatenation
            if (typeof a === "string" || typeof b === "string" || typeof a === "object" || typeof b === "object") {
              const strA = a == null ? "" : typeof a === "object" ? (JSON.stringify(a) ?? "") : String(a);
              const strB = b == null ? "" : typeof b === "object" ? (JSON.stringify(b) ?? "") : String(b);
              return strA + strB;
            }
            return a + b; 
          }
        : (ctx: SpFormatterContextValue) => (l(ctx) ?? 0) - (right(ctx) ?? 0);
    }
    return left;
  }

  function parseMultiplicative(): any {
    let left = parseUnary();
    while (tokens[pos] === "*" || tokens[pos] === "/" || tokens[pos] === "%") {
      const op = tokens[pos++];
      const right = parseUnary();
      const l = left;
      switch (op) {
        case "*": left = (ctx: SpFormatterContextValue) => (l(ctx) ?? 0) * (right(ctx) ?? 0); break;
        case "/": left = (ctx: SpFormatterContextValue) => { const r = right(ctx) ?? 0; return r !== 0 ? (l(ctx) ?? 0) / r : 0; }; break;
        case "%": left = (ctx: SpFormatterContextValue) => (l(ctx) ?? 0) % (right(ctx) ?? 1); break;
      }
    }
    return left;
  }

  function parseUnary(): any {
    if (tokens[pos] === "!") {
      pos++;
      const operand = parseUnary();
      return (ctx: SpFormatterContextValue) => !operand(ctx);
    }
    // Unary minus / plus: "-1", "[$A] > -5", "-[$A]" (binary +/- are consumed by parseAdditive)
    if (tokens[pos] === "-" || tokens[pos] === "+") {
      const sign = tokens[pos++] === "-" ? -1 : 1;
      const operand = parseUnary();
      return (ctx: SpFormatterContextValue) => sign * Number(operand(ctx) ?? 0);
    }
    return parsePrimary();
  }

  function parsePrimary(): any {
    const token = tokens[pos++];
    if (!token) return () => "";

    const firstChar = token[0];

    // Static tokens (fastest lookup)
    // Important: use Object.hasOwn, otherwise Object.prototype methods
    // like "toString" or "valueOf" are recognized by mistake
    if (Object.hasOwn(staticTokens, token)) {
      return staticTokens[token];
    }

    // Parenthesized expression
    if (firstChar === "(") {
      const inner = parse();
      if (tokens[pos] === ")") pos++;
      return inner;
    }

    // Field refs: [$Field] or [!Field]
    if (firstChar === "[") {
      if (token[1] === "$") {
        const path = token.slice(2, -1);
        const dotIndex = path.indexOf(".");
        if (dotIndex === -1) {
          return (ctx: SpFormatterContextValue) => resolveFieldValue(path, ctx);
        }
        const fieldName = path.substring(0, dotIndex);
        const subProperty = path.substring(dotIndex + 1);
        return (ctx: SpFormatterContextValue) => resolveFieldValue(fieldName, ctx, subProperty);
      }
      if (token[1] === "!") {
        const path = token.slice(2, -1);
        return (ctx: SpFormatterContextValue) => getFieldMetaData(path, ctx);
      }
    }

    // @ references
    if (firstChar === "@") {
      if (token.startsWith("@currentField.")) {
        const prop = token.slice(14);
        return (ctx: SpFormatterContextValue) => resolveCurrentField(ctx, prop);
      }
      if (token.startsWith("@me.")) {
        const prop = token.slice(4);
        return (ctx: SpFormatterContextValue) => ctx.me?.[prop as keyof typeof ctx.me];
      }
      if (token.startsWith("@window.")) {
        const prop = token.slice(8);
        return (ctx: SpFormatterContextValue) => ctx.window?.[prop as keyof typeof ctx.window];
      }
      if (token.startsWith("@thumbnail.")) {
        const size = token.slice(11);
        return (ctx: SpFormatterContextValue) => ctx.row?.["@thumbnail"]?.[size] ?? "";
      }
    }

    // Function call
    if (tokens[pos] === "(") {
      pos++; // skip '('
      const args: any[] = [];
      while (tokens[pos] !== ")" && pos < tokens.length) {
        args.push(parse());
        if (tokens[pos] === ",") pos++;
      }
      pos++; // skip ')'
      
      // loopIndex('item') reads the position from the context of the forEach loop
      if (token === "loopIndex") {
        return (ctx: SpFormatterContextValue) => ctx[`@loopIndex_${args[0]?.(ctx)}`] ?? 0;
      }

      const fn = spFunctions[token];

      if (fn) {
        // Optimization: direct calls for few arguments, null-safe
        const len = args.length;
        if (len === 0) return () => fn() ?? "";
        if (len === 1) return (ctx: SpFormatterContextValue) => fn(args[0](ctx)) ?? "";
        if (len === 2) return (ctx: SpFormatterContextValue) => fn(args[0](ctx), args[1](ctx)) ?? "";
        if (len === 3) return (ctx: SpFormatterContextValue) => fn(args[0](ctx), args[1](ctx), args[2](ctx)) ?? "";
        return (ctx: SpFormatterContextValue) => fn(...args.map(a => a(ctx))) ?? "";
      }
      // Unknown function: return an empty string
      console.warn("[evalExpression] Unknown function:", token);
      return () => "";
    }

    // String literal
    if (firstChar === '"' || firstChar === "'") {
      const val = token.slice(1, -1);
      return () => val;
    }

    // Number literal
    const num = Number(token);
    if (!isNaN(num) && token !== "") {
      return () => num;
    }

    // Iterator variable (e.g. in forEach) or unknown token
    return (ctx: SpFormatterContextValue) => ctx[token] ?? token;
  }

  const compiled = parse();
  return compiled;
}

function tokenize(expr: string): string[] {
  // Regex for all token types:
  // - Field references: [$Field.prop] or [!Field.prop]
  // - Operators: ==, !=, <=, >=, &&, ||
  // - Single chars: (), ?, :, +, -, *, /, %, <, >, !
  // - String literals: "..." or '...'
  // - @ references: @currentField.prop, @me.email, @now, @rowIndex, @window.*, @thumbnail.*
  // - Identifiers/numbers: word characters and dots
  const regex = /\s*(\[\$[^\]]+\]|\[![^\]]+\]|==|!=|<=|>=|&&|\|\||[(),?:+\-*/%<>!]|"[^"]*"|'[^']*'|@[\w.]+|[\w.]+)\s*/g;
  const tokens: string[] = [];
  let m: RegExpExecArray | null;

  while ((m = regex.exec(expr))) {
    tokens.push(m[1]);
  }

  return tokens;
}