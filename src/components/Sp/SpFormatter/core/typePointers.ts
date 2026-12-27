import { convertTimezoneLocalToSPServer, isValidDate } from "./helpers";

import { TypePointerFn } from "./types";

// SharePoint field types and their default pointer functions
export const DEFAULT_TYPE_POINTERS: Record<string, TypePointerFn> = {
  // URL / hyperlink fields
  'URL': (value, sub, ctx) => {
    return sub === 'desc' ? value?.['Description'] : value?.Url
  },
  'Hyperlink': (value, sub, ctx) => sub === 'desc' ? value?.['Description'] : value?.Url,
  // User / person fields
  'User': (value, sub, ctx) => {
    if (sub) {
      if (Array.isArray(value)) {
        return value?.[0]?.[sub]
      } else {
        return value?.[sub];
      }
    } else {
      return value;
    }
  },
  'UserMulti': (value, sub, ctx) => {
    if (!Array.isArray(value)) return sub ? value?.[sub] : value?.title;
    // Without subProperty: return the raw array (for forEach / length), otherwise e.g. person.id/email would be lost
    if (!sub) return value;
    return value.map(item => item?.[sub]);
  },

  // Lookup fields
  'Lookup': (value, sub, ctx) => {
    // renderListDataAsStream returns an array for a single lookup, too
    const lookup = Array.isArray(value) ? value[0] : value;
    return sub ? lookup?.[sub] : lookup?.lookupValue;
  },
  'LookupMulti': (value, sub, ctx) => {
    if (!Array.isArray(value)) return sub ? value?.[sub] : value?.lookupValue;
    // Without subProperty: return the raw array (for forEach / length), otherwise e.g. lookupId would be lost
    if (!sub) return value;
    return value.map(item => item?.[sub]);
  },
  // Taxonomy/Managed Metadata
  'TaxonomyFieldType': (value, sub, ctx) => sub ? value?.[sub] : value?.Label,
  'TaxonomyFieldTypeMulti': (value, sub, ctx) => {
    if (!Array.isArray(value)) return sub ? value?.[sub] : value?.Label;
    // Without subProperty: return the raw array (for forEach / length), otherwise e.g. TermGuid would be lost
    if (!sub) return value;
    return value.map(item => item?.[sub]);
  },
  // Image
  'Image': (value, sub, ctx) => sub ? value?.[sub] : value?.serverRelativeUrl,
  // These types have no pointer (direct value)
  'Text': (value, sub, ctx) => sub ? value?.[sub] : value,
  'Note': (value, sub, ctx) => sub ? value?.[sub] : value,
  'Number': (value, sub, ctx) => sub ? value?.[sub] : value,
  'Currency': (value, sub, ctx) => {
    return sub ? value?.[sub] : value;
  },
  'DateTime': (value, sub, ctx, isCurrentField) => {
    
    if (sub === 'displayValue') {
        return isValidDate(value)
          ? new Date(value).toLocaleString(ctx?.locale, {
              dateStyle: 'short',
              timeStyle: 'short',
              ...(ctx?.timeZone ? { timeZone: ctx.timeZone } : {})
            })
          : '';
    }
    
    if (isCurrentField) return value;

    const dateValue = sub ? value?.[sub] : value;

    return isValidDate(dateValue) ? convertTimezoneLocalToSPServer(dateValue, ctx?.timeZone) : '';
  },
  'Boolean': (value, sub, ctx) => {
    if (sub === 'displayValue') return value ? (ctx?.strings?.yes ?? 'Yes') : (ctx?.strings?.no ?? 'No');
    return sub ? value?.[sub] : value;
  },
  'Choice': (value, sub, ctx) => sub ? value?.[sub] : value,
  'MultiChoice': (value, sub, ctx) => sub ? value?.[sub] : value,
  'Counter': (value, sub, ctx) => sub ? value?.[sub] : value,
  'Attachments': (value, sub, ctx) => sub ? value?.[sub] : value,
  'Calculated': (value, sub, ctx) => sub ? value?.[sub] : value,
};
