import { SpFormatterContextValue } from "./types";

export function getFieldMetaData(path: string, ctx: SpFormatterContextValue): any {
  if (!path || !ctx.fieldMetaData) return ""

  const parts = path.split(".")

  const field: any = ctx.fieldMetaData[parts[0]]

  let val = ""

  if (parts && parts.length > 1) {
    val = field?.[parts[1]] ?? "";
  } else if (field?.DisplayName) {
    val = field.DisplayName
  }

  return val;
}

