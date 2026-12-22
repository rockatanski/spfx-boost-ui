import { SpFormatterContextValue } from "./types";

export const getFieldReference = (value: string, ctx: SpFormatterContextValue): string => {
    const fieldMatch = value.match(/^\[\$([^\]]+)\]$/);

    if (fieldMatch) {
        const path = fieldMatch[1];
        const dotIndex = path.indexOf('.');

        if (dotIndex === -1) {
            // No dot: resolveFieldValue without subProperty
            return ctx.fieldMetaData?.[path] ? path : '';
        }
        // With dot: field name + subProperty
        const fieldName = path.substring(0, dotIndex);
        const subProperty = path.substring(dotIndex + 1);

        return ctx.fieldMetaData?.[fieldName] ? `${fieldName}.${subProperty}` : '';
    }

    return '';
}