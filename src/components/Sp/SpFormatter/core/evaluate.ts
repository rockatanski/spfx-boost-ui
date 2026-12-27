import { getGlobalWindow } from "./helpers";
import { SpFormatterContextValue } from "./types";
import { evalExpression } from "./evalExpression";
import { evalOperator } from "./evalOperator";
import { getFieldMetaData } from "./getFieldMetaData";
import { resolveCurrentField } from "./resolveCurrentField";
import { resolveFieldValue } from "./resolveFieldValue";
import { resolveNow } from "./dateValues";

// Sanitize result to prevent [object X] appearing in output
function sanitizeResult(result: any): any {
  if (result == null) return "";
  if (typeof result === "string" || typeof result === "number" || typeof result === "boolean") return result;
  // Check for problematic string representations  
  const str = String(result);
  if (str.startsWith('[object ')) {
    console.warn('[evaluate] Problematic result:', { result, str });
    return "";
  }
  return result;
}

export function evaluate(val: any, ctx: SpFormatterContextValue): any {
  if (val == null) return "";

  // Array: evaluate recursively
  if (Array.isArray(val)) {
    return val.map(item => evaluate(item, ctx));
  }

  // Operator-Object Syntax: { "operator": "+", "operands": [...] }
  if (typeof val === "object" && val.operator) {
    // number literals stay numbers: { "operator": "+", "operands": ["[$Count]", 1] } adds instead of concatenating
    // boolean literals stay booleans: { "operator": "==", "operands": ["[$Done]", true] } compares with the value of a Yes/No column
    const operands = val.operands.map((o: any) => typeof o === "number" || typeof o === "boolean" ? o : evaluate(o, ctx));
    const result = evalOperator(val.operator, operands, ctx);
    return sanitizeResult(result);
  }

  // Any object: evaluate all values recursively (for style, attributes, etc.)
  if (typeof val === "object") {
    const result: Record<string, any> = {};
    for (const [key, v] of Object.entries(val)) {
      result[key] = evaluate(v, ctx);
    }
    return result;
  }

  if (typeof val !== "string") {
    if (val == null) return "";
    if (typeof val === "object") {
      try { return JSON.stringify(val) ?? ""; } catch { return ""; }
    }
    return String(val);
  }

  // Expression syntax: "=concat(...)", or "concat(...)" if it looks like a function call
  if (val.startsWith("=")) {
    return evalExpression(val.slice(1), ctx);
  }

  // Function calls without the "=" prefix (e.g. in forEach: "split('...',',')")
  if (/^\w+\(/.test(val)) {
    return evalExpression(val, ctx);
  }

  if (val.startsWith("[") || val.startsWith("@")) {
    return evalExpression(val, ctx);
  }

  // @currentField and sub properties (with type pointer support)
  if (val === "@currentField") return resolveCurrentField(ctx, undefined);
  if (val.startsWith("@currentField.")) {
    const prop = val.slice(14);
    // Use the pointer function with subProperty
    return resolveCurrentField(ctx, prop);
  }

  // @now
  if (val === "@now") return resolveNow(ctx);

  // @me and sub properties
  if (val === "@me") return ctx.me ?? "";

  // @currentWeb: url of the current web
  if (val === "@currentWeb") return ctx.currentWeb ?? "";

  // @rowIndex
  if (val === "@rowIndex") return ctx.rowIndex ?? "";

  // @isSelected
  if (val === "@isSelected") return ctx.isSelected ?? "";

  // @window
  if (val.startsWith("@window.")) {
    const prop = val.slice(8);

    const win = ctx.window ?? getGlobalWindow();
    if (prop === "innerWidth") {
        return win?.innerWidth ?? ""
    } else if (prop === "innerHeight") {
        return win?.innerHeight ?? "";
    }

    return ""
  }

  // @thumbnail for filepreview
  if (val.startsWith("@thumbnail.")) {
    const size = val.slice(11); // small, medium, large
    return ctx.row?.["@thumbnail"]?.[size] ?? ctx.row?.["FileLeafRef"] ?? "";
  }

  // Iterator variable of forEach (e.g. "item" for forEach="item in [$Tags]")
  if (ctx[val] !== undefined) {
    return ctx[val];
  }

  // Field reference: [$FieldName] or [$FieldName.property] (with type pointer support)
  const fieldMatch = val.match(/^\[\$([^\]]+)\]$/);
  if (fieldMatch) {
    const path = fieldMatch[1];
    const dotIndex = path.indexOf('.');
    if (dotIndex === -1) {
      // No dot: resolveFieldValue without subProperty
      return resolveFieldValue(path, ctx);
    }
    // With dot: field name + subProperty
    const fieldName = path.substring(0, dotIndex);
    const subProperty = path.substring(dotIndex + 1);
    return resolveFieldValue(fieldName, ctx, subProperty);
  }

  // Field metadata reference: [!FieldName] reads fieldMetaData (e.g. [!Title.DisplayName])
  const schemaMatch = val.match(/^\[!([^\]]+)\]$/);
  if (schemaMatch) return getFieldMetaData(schemaMatch[1], ctx);

  return val;
}