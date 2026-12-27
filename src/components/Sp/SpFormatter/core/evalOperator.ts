import { SpFormatterContextValue } from "./types";
import { createDate, spFunctions } from "./spFunctions";
import { addDateValues, compareValues } from "./dateValues";
import { toList } from "./displayText";

// SharePoint treats null/undefined as equal to empty string
const isEmptyValue = (v: any) => v === null || v === undefined || v === '';

// Helper to safely convert values to string (handles objects)
const safeString = (v: any): string => {
  if (v == null) return "";
  if (typeof v === "object") {
    try { return JSON.stringify(v) ?? ""; } catch { return ""; }
  }
  return String(v);
};

// Operator lookup table
const operators: Record<string, (vals: any[], ctx?: SpFormatterContextValue) => any> = {
  // Arithmetic
  "+": (vals) => vals.reduce((a, b) => {
    // Date + number (e.g. @now + 86400000)
    const dateSum = addDateValues(a, b);
    if (dateSum !== undefined) return dateSum;
    if (a == null && b == null) return "";
    if (a == null) return typeof b === "object" ? safeString(b) : b;
    if (b == null) return typeof a === "object" ? safeString(a) : a;
    // If either is string or object, use safe string concatenation
    if (typeof a === "string" || typeof b === "string" || typeof a === "object" || typeof b === "object") {
      return safeString(a) + safeString(b);
    }
    return a + b;
  }),
  "-": (vals) => (vals[0] ?? 0) - (vals[1] ?? 0),
  "*": (vals) => (vals[0] ?? 0) * (vals[1] ?? 0),
  "/": (vals) => { const d = vals[1] ?? 0; return d !== 0 ? (vals[0] ?? 0) / d : 0; },
  "%": (vals) => (vals[0] ?? 0) % (vals[1] ?? 1),

  // Comparison
  "==": (vals) => (isEmptyValue(vals[0]) && isEmptyValue(vals[1])) ? true : vals[0] == vals[1],
  "!=": (vals) => (isEmptyValue(vals[0]) && isEmptyValue(vals[1])) ? false : vals[0] != vals[1],
  "<": (vals) => compareValues("<", vals[0], vals[1]),
  ">": (vals) => compareValues(">", vals[0], vals[1]),
  "<=": (vals) => compareValues("<=", vals[0], vals[1]),
  ">=": (vals) => compareValues(">=", vals[0], vals[1]),

  // Logical
  "&&": (vals) => vals.every(Boolean),
  "||": (vals) => vals.some(Boolean),
  "!": (vals) => !vals[0],
  "?": (vals) => vals[0] ? (vals[1] ?? "") : (vals[2] ?? ""),
  ":": (vals) => vals[0] ? (vals[1] ?? "") : (vals[2] ?? ""),

  // Type conversion
  "toString()": (vals) => safeString(vals[0]),
  "Number()": (vals) => {
    return spFunctions.Number(vals[0]);
  },

  // Date creation
  "Date()": (vals) => createDate(vals[0], vals[1], vals[2], vals[3], vals[4]),
  "toDate()": (vals) => new Date(vals[0]),
  "toDateString()": (vals) => vals[0] ? new Date(vals[0]).toDateString() : "",
  "toLocaleString()": (vals) => vals[0] ? new Date(vals[0]).toLocaleString() : "",
  "toLocaleDateString()": (vals) => vals[0] ? new Date(vals[0]).toLocaleDateString() : "",
  "toLocaleTimeString()": (vals) => vals[0] ? new Date(vals[0]).toLocaleTimeString() : "",

  // Math
  "cos": (vals) => Math.cos(vals[0] ?? 0),
  "sin": (vals) => Math.sin(vals[0] ?? 0),
  "abs": (vals) => Math.abs(vals[0] ?? 0),
  "floor": (vals) => Math.floor(vals[0] ?? 0),
  "ceiling": (vals) => Math.ceil(vals[0] ?? 0),
  "pow": (vals) => Math.pow(vals[0] ?? 0, vals[1] ?? 0),

  // String/Array
  "indexOf": (vals) => {
    if (vals[0] == null) return -1;
    if (Array.isArray(vals[0])) return vals[0].indexOf(vals[1]);
    return safeString(vals[0]).indexOf(vals[1]);
  },
  "lastIndexOf": (vals) => safeString(vals[0]).lastIndexOf(vals[1] ?? ""),
  "join": (vals) => Array.isArray(vals[0]) ? vals[0].map(a => safeString(a)).join(vals[1] ?? "") : "",
  "length": (vals) => Array.isArray(vals[0]) ? vals[0].length : (vals[0] == null || vals[0] === "" ? 0 : 1),
  "substring": (vals) => {
    const str = safeString(vals[0]);
    const start = vals[1] ?? 0;
    const end = vals[2] ?? str.length;
    return str.substring(Math.min(start, end), Math.max(start, end));
  },
  "replace": (vals) => Array.isArray(vals[0]) 
    ? vals[0].map((item: any) => item === vals[1] ? vals[2] : item) 
    : safeString(vals[0]).replace(vals[1], vals[2]),
  "replaceAll": (vals) => Array.isArray(vals[0]) 
    ? vals[0].map((item: any) => item === vals[1] ? vals[2] : item) 
    : safeString(vals[0]).split(vals[1]).join(vals[2]),
  "padStart": (vals) => safeString(vals[0]).padStart(vals[1], vals[2] ?? " "),
  "padEnd": (vals) => safeString(vals[0]).padEnd(vals[1], vals[2] ?? " "),
  "startsWith": (vals) => safeString(vals[0]).startsWith(vals[1]),
  "endsWith": (vals) => safeString(vals[0]).endsWith(vals[1]),
  "split": (vals) => safeString(vals[0]).split(vals[1]),
  "toLowerCase": (vals) => safeString(vals[0]).toLowerCase(),
  "toUpperCase": (vals) => safeString(vals[0]).toUpperCase(),
  "trim": (vals) => safeString(vals[0]).trim(),

  // Date operations
  "addDays": (vals) => { const d = new Date(vals[0]); d.setDate(d.getDate() + Number(vals[1])); return d; },
  "addMinutes": (vals) => new Date(new Date(vals[0]).getTime() + vals[1] * 60000),
  "getDate": (vals) => new Date(vals[0]).getDate(),
  "getMonth": (vals) => new Date(vals[0]).getMonth(),
  "getYear": (vals) => new Date(vals[0]).getFullYear(),

  // Loop/Array
  "loopIndex": (vals, ctx) => ctx?.[`@loopIndex_${vals[0]}`] ?? 0,
  "appendTo": (vals) => [...toList(vals[0]), vals[1]],
  "removeFrom": (vals) => toList(vals[0]).filter((item: any) => item !== vals[1]),

  // Utility
  "getUserImage": (vals) => {
    const sizeMap: Record<string, string> = { s: "S", small: "S", m: "M", medium: "M", l: "L", large: "L" };
    const size = sizeMap[String(vals[1] ?? "s").toLowerCase()] || "S";
    return `/_layouts/15/userphoto.aspx?size=${size}&accountname=${encodeURIComponent(vals[0] || "")}`;
  },
  "getThumbnailImage": (vals) => vals[0]?.serverRelativeUrl || vals[0]?.Url || vals[0] || "",
};

export function evalOperator(op: string, vals: any[], ctx?: SpFormatterContextValue): any {
  const fn = operators[op];
  if (!fn) return "";
  const result = fn(vals, ctx);
  return result ?? "";
}
