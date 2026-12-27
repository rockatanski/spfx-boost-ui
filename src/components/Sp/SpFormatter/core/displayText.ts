/** Lists for appendTo and removeFrom, a single value (e.g. a column with one person) is a list with one entry */
export const toList = (value: any): any[] => Array.isArray(value) ? value : value == null || value === '' ? [] : [value];

// ========== Display text of object values ==========
// taxonomy { Label, TermID }, lookup { lookupId, lookupValue }, person { title, email }, url { Url, Description }
export function getObjectDisplayText(value: any): string {
  if (value == null) return "";

  if (Array.isArray(value)) {
    return value.map(getObjectDisplayText).filter(text => text !== "").join(", ");
  }

  if (typeof value !== 'object') return String(value);

  if (value instanceof Date) return value.toLocaleString();

  const displayValue = value.Label ?? value.lookupValue ?? value.title ?? value.Description ?? value.Url ?? value.displayValue;
  if (displayValue != null) return String(displayValue);

  try {
    return JSON.stringify(value) ?? "";
  } catch {
    return "";
  }
}
