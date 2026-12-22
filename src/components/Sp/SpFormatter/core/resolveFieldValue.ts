import { booleanIsTrue } from "./helpers";

import { DEFAULT_TYPE_POINTERS } from "./typePointers";
import { SpFormatterContextValue } from "./types";

function getPropertyValue(value: any, path?: string): any {
  if (!path || value == null) return value;

  return path.split('.').reduce((currentValue, segment) => {
    if (currentValue == null) return undefined;

    if (Object.prototype.hasOwnProperty.call(currentValue, segment)) {
      return currentValue[segment];
    }

    const matchingKey = Object.keys(currentValue).find(key => key.toLowerCase() === segment.toLowerCase());
    return matchingKey ? currentValue[matchingKey] : undefined;
  }, value);
}

// Sanitize result to prevent [object X] in output
function sanitizeResult(result: any): any {
  if (result == null) return "";

  if (
    typeof result === "string" || 
    typeof result === "number" || 
    typeof result === "boolean" || 
    Array.isArray(result) || 
    typeof result === "object"
  ) return result;

  const str = String(result);

  if (str.startsWith('[object ')) return "";
  return result;
}

// ========== Resolve a field value with its type pointer ==========
export function resolveFieldValue(fieldName: string, ctx: SpFormatterContextValue, subProperty?: string, isCurrentField?: boolean, isTextContent?: boolean): any {
  // Guard: fieldName must be defined
  if (fieldName === null || fieldName === undefined) {
    console.warn("[resolveFieldValue] fieldName is null/undefined");
    return "";
  }

  // First look for iterator variables of forEach in the context
  // They are stored directly in ctx (e.g. ctx["UTC"] of forEach="UTC in ...")
  const ctxValue = ctx[fieldName];
  const inRow = ctx.row?.hasOwnProperty(fieldName);
  
  if (ctxValue !== undefined && !inRow) {
    const result = getPropertyValue(ctxValue, subProperty);
    return sanitizeResult(result);
  }

  const rawValue = ctx.row?.[fieldName];
 
  if (rawValue == null) return "";
  
  // No rowSchema: read the value directly
  if (!ctx.rowSchema) {
    const result = getPropertyValue(rawValue, subProperty);
    return sanitizeResult(result);
  }
  
  const fieldType = ctx.rowSchema[fieldName];
  if (!fieldType) {
    const result = getPropertyValue(rawValue, subProperty);
    return sanitizeResult(result);
  }
  
  const pointerFn = DEFAULT_TYPE_POINTERS?.[fieldType];
  if (!pointerFn) {
    const result = getPropertyValue(rawValue, subProperty);
    return sanitizeResult(result);
  }
  
  // Boolean of renderListDataAsStream (SpTable): "<field>" = localized display text ("Ja" / "Nein"),
  // "<field>.value" = "1" / "0" -> expressions like [$Field] == true or if([$Field], ...) need the boolean value
  const booleanValue = fieldType === 'Boolean' ? ctx.row?.[`${fieldName}.value`] : undefined;

  if (booleanValue !== undefined && typeof rawValue === 'string') {
    // display text: same output as SharePoint (regional strings of the web)
    if (subProperty === 'displayValue' || isTextContent) return rawValue;

    return sanitizeResult(pointerFn(booleanIsTrue(booleanValue), subProperty, ctx, isCurrentField));
  }

  // DateTime.displayValue: SharePoint already delivers the value formatted with the regional settings
  // of the web (e.g. "31.12.2026 09:08"), the ISO value is in "<field>." -> same output as SharePoint
  if (fieldType === 'DateTime' && subProperty === 'displayValue' && typeof rawValue === 'string' && ctx.row?.[`${fieldName}.`]) {
    return rawValue;
  }

  // URL fields without RenderURLFieldInJSON: "<field>" = url, "<field>.desc" = description
  if ((fieldType === 'URL' || fieldType === 'Hyperlink') && typeof rawValue === 'string') {
    const urlValue = { Url: rawValue, Description: ctx.row?.[`${fieldName}.desc`] || rawValue };
    return sanitizeResult(pointerFn(urlValue, subProperty, ctx, isCurrentField));
  }

  // Call the pointer function with rawValue and the optional subProperty
  const pointerValue = fieldType === 'DateTime' && !isTextContent
    ? ctx.row?.[`${fieldName}.`] ?? rawValue
    : rawValue;
  
  const result = pointerFn(pointerValue, subProperty, ctx, isCurrentField);
  return sanitizeResult(result);
}