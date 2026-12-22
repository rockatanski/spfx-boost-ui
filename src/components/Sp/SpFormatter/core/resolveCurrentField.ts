import { SpFormatterContextValue } from "./types";
import { resolveFieldValue } from "./resolveFieldValue";

// ========== Resolve currentField with its type pointer ==========
export function resolveCurrentField(ctx: SpFormatterContextValue, subProperty?: string, isTextContent?: boolean): any {
  if (!ctx.currentFieldName) {
    console.warn("[resolveCurrentField] currentFieldName is not set in context");
    return "";
  }
  
  return resolveFieldValue(ctx.currentFieldName, ctx, subProperty, true, isTextContent);
}
