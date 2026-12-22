// export const inlineEditFieldTypes = {

const inlineEditTypes = ['Text', 'Note', 'DateTime', 'Number', 'Currency', 'Choice', 'MultiChoice', 'Lookup', 'LookupMulti', 'User', 'UserMulti'];

export const isSupportedInlineEditField = (type?: string) => {

    return !!type && inlineEditTypes.includes(type);
}