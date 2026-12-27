import { toList } from "./displayText";

// ========== All official SharePoint formatter functions ==========

export function toNumber(value: any): number {
  if (value == null || value === "") return 0;
  if (typeof value === "number") return isNaN(value) ? 0 : value;

  const numericValue = Number(value);
  if (!isNaN(numericValue)) return numericValue;

  if (typeof value === "string") {
    const date = new Date(value);
    if (!isNaN(date.getTime())) {
      // DateTime values without an explicit offset represent a local wall-clock
      // time in column formatting. Keep those components unchanged.
      const hasExplicitTimezone = /(?:Z|[+-]\d{2}:?\d{2})$/i.test(value.trim());
      return hasExplicitTimezone
        ? date.getTime()
        : Date.UTC(
            date.getFullYear(),
            date.getMonth(),
            date.getDate(),
            date.getHours(),
            date.getMinutes(),
            date.getSeconds(),
            date.getMilliseconds()
          );
    }
  }

  return 0;
}

/**
 * Date(): one value (text, number or date, e.g. Date('12/26/1981')) like SharePoint, or year, month (1-12), day, ...
 * An empty value stays empty instead of "Invalid Date".
 */
export function createDate(value: any, month?: number, day = 1, hours = 0, minutes = 0, seconds = 0): Date | "" {
  if (value == null || value === "") return "";
  if (month == null) return new Date(value);
  return new Date(value, month - 1, day, hours, minutes, seconds);
}

export const spFunctions: Record<string, (...args: any[]) => any> = {
  // Conditional - return "" for undefined false branch (SharePoint behavior)
  if: (cond, t, f) => cond ? (t ?? "") : (f ?? ""),

  // String Functions
  toString: (v) => {
    if (v == null) return "";
    if (typeof v === "object") return JSON.stringify(v) ?? "";
    return String(v);
  },
  toUpperCase: (s) => String(s ?? "").toUpperCase(),
  toLowerCase: (s) => String(s ?? "").toLowerCase(),
  substring: (s, start, len) => {
    const str = String(s ?? "");
    const startIdx = Math.min(start ?? 0, len ?? str.length);
    const endIdx = Math.max(start ?? 0, len ?? str.length);
    return str.substring(startIdx, endIdx);
  },
  indexOf: (arr, val) => {
    if (arr == null) return -1;
    if (Array.isArray(arr)) return arr.indexOf(val);
    return String(arr).indexOf(val);
  },
  lastIndexOf: (s, search) => String(s ?? "").lastIndexOf(search),
  startsWith: (s, search) => String(s ?? "").startsWith(search ?? ""),
  endsWith: (s, search) => String(s ?? "").endsWith(search ?? ""),
  join: (arr, sep) => Array.isArray(arr) ? arr.map(a => a == null ? "" : typeof a === "object" ? JSON.stringify(a) ?? "" : String(a)).join(sep ?? "") : "",
  split: (s, sep) => String(s ?? "").split(sep ?? ""),
  concat: (...args) => args.map(a => a == null ? "" : typeof a === "object" ? JSON.stringify(a) ?? "" : String(a)).join(""),
  padStart: (s, len, fill) => String(s ?? "").padStart(len, fill ?? " "),
  padEnd: (s, len, fill) => String(s ?? "").padEnd(len, fill ?? " "),
  trim: (s) => String(s ?? "").trim(),
  replace: (s, search, repl) => {
    if (Array.isArray(s)) {
      return s.map(item => item === search ? repl : item);
    }
    return String(s ?? "").replace(search, repl);
  },
  replaceAll: (s, search, repl) => {
    if (Array.isArray(s)) {
      return s.map(item => item === search ? repl : item);
    }
    return String(s ?? "").split(search).join(repl);
  },
  length: (v) => {
    if (Array.isArray(v)) return v.length;
    if (v == null || v === "") return 0;
    return 1; // SP behavior: returns 1 for non-empty values, not string length
  },

  // Math Functions
  Number: (v) => {
    return toNumber(v);
  },
  abs: (n) => Math.abs(n ?? 0),
  floor: (n) => Math.floor(n ?? 0),
  ceiling: (n) => Math.ceil(n ?? 0),
  round: (n) => Math.round(n ?? 0),
  pow: (base, exp) => Math.pow(base ?? 0, exp ?? 0),
  sqrt: (n) => Math.sqrt(n ?? 0),
  cos: (n) => Math.cos(n ?? 0),
  sin: (n) => Math.sin(n ?? 0),
  log: (n) => Math.log(n ?? 1),
  exp: (n) => Math.exp(n ?? 0),
  max: (...args) => Math.max(...args.map(a => a ?? 0)),
  min: (...args) => Math.min(...args.map(a => a ?? 0)),
  mod: (a, b) => (a ?? 0) % (b ?? 1),

  // Date Functions
  Date: createDate,
  toDate: (v) => v ? new Date(v) : null,
  toDateString: (d) => d ? new Date(d).toDateString() : "", // "Wed Aug 03 2022" format
  toLocaleString: (d) => d ? new Date(d).toLocaleString() : "",
  toLocaleDateString: (d) => d ? new Date(d).toLocaleDateString() : "",
  toLocaleTimeString: (d) => d ? new Date(d).toLocaleTimeString() : "",
  addDays: (d, days) => { const r = new Date(d); r.setDate(r.getDate() + days); return r; },
  addMinutes: (d, mins) => new Date(new Date(d).getTime() + mins * 60000),
  getDate: (d) => new Date(d).getDate(),
  getMonth: (d) => new Date(d).getMonth(), // 0-based as in the SharePoint docs
  getYear: (d) => new Date(d).getFullYear(),

  // Array/Loop Functions: loopIndex needs the context, see evalExpression
  
  // Utility
  getUserImage: (email, size = "S") => {
    const sizeMap: Record<string, string> = { s: "S", small: "S", m: "M", medium: "M", l: "L", large: "L" };
    const actualSize = sizeMap[String(size).toLowerCase()] || "S";
  
    return `/_layouts/15/userphoto.aspx?size=${actualSize}&accountname=${encodeURIComponent(email || "")}`;
  },
  getThumbnailImage: (field, width, height) => {
    // Returns URL for image field thumbnail
    if (!field) return "";
    if (typeof field === "string") return field;
    return field.serverRelativeUrl || field.Url || "";
  },
  appendTo: (arr, val) => [...toList(arr), val],
  removeFrom: (arr, val) => toList(arr).filter((item: any) => item !== val),
};