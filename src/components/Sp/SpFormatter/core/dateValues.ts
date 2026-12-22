import { convertTimezoneLocalToSPServer } from "./helpers";

import { SpFormatterContextValue } from "./types";
import { toNumber } from "./spFunctions";

// ISO date of SharePoint / the formatter (e.g. "2026-11-27", "2026-11-27T03:27:55Z", "2026-11-27T03:27:55.000+01:00")
const ISO_DATE_REGEX = /^\d{4}-\d{2}-\d{2}(T\d{2}:\d{2}(:\d{2}(\.\d+)?)?(Z|[+-]\d{2}:?\d{2})?)?$/i;

const isDateValue = (value: any): boolean =>
  value instanceof Date || (typeof value === "string" && ISO_DATE_REGEX.test(value.trim()));

let nowCache: { key: string; value: Date } | undefined;

/**
 * @now: current date, shifted to the time zone of the web like the DateTime field values
 * (DEFAULT_TYPE_POINTERS -> convertTimezoneLocalToSPServer), so [$Date] > @now and
 * toLocaleDateString([$Date]) == toLocaleDateString(@now) compare the same wall-clock time.
 * ctx.now (if passed) wins. Cached per second: evaluated for every cell on every render.
 */
export function resolveNow(ctx: SpFormatterContextValue): Date {
  if (ctx.now) return ctx.now;

  const key = Math.floor(Date.now() / 1000) + "|" + (ctx.timeZone ?? "");
  if (nowCache?.key === key) return nowCache.value;

  const now = new Date();
  let value = now;

  if (ctx.timeZone) {
    try {
      value = new Date(convertTimezoneLocalToSPServer(now.toISOString(), ctx.timeZone) ?? now);
    } catch {
      // invalid time zone: browser time
      value = now;
    }
  }

  nowCache = { key, value };
  return value;
}

/**
 * Comparison like SharePoint: dates (Date / ISO string) are compared as numbers
 * ("2026-11-28T08:00:00Z" > new Date() is always false in JavaScript: string -> NaN)
 */
export function compareValues(op: "<" | ">" | "<=" | ">=", left: any, right: any): boolean {
  if (isDateValue(left) || isDateValue(right)) {
    left = toNumber(left);
    right = toNumber(right);
  }

  switch (op) {
    case "<": return left < right;
    case ">": return left > right;
    case "<=": return left <= right;
    case ">=": return left >= right;
  }
}

/**
 * Date + number (e.g. @now + 86400000): milliseconds like SharePoint, not string concatenation.
 * Returns undefined if no date is involved.
 */
export function addDateValues(a: any, b: any): number | undefined {
  if (a instanceof Date && typeof b === "number") return a.getTime() + b;
  if (b instanceof Date && typeof a === "number") return a + b.getTime();
  return undefined;
}
