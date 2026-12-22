/**
 * Overview of all components for docs/README.md (written by scripts/generate-docs.cjs).
 * doc: page in docs/ (with #anchor when one page documents several components).
 */

const sections = [
  {
    title: 'Setup',
    intro: 'New here? [Getting started](components/setup/getting-started.md) shows how to install Boost UI and use the first component. The providers are optional, but they make development much easier: set the SharePoint context and the theme once for all components. Without them, pass `context` and `web` as props and use your own `FluentProvider`.',
    columns: ['Component', 'Type', 'Description'],
    rows: [
      ['Getting started', 'Guide', 'Install the package, register the texts, wrap your app, Graph permissions', 'components/setup/getting-started.md'],
      ['SpContextProvider', 'SharePoint', 'Provides SPFx context, web, user and time zone to all components (or pass context and web as props)', 'components/setup/spcontextprovider.md'],
      ['SpFluentProvider', 'Display', 'Fluent UI v9 provider for SharePoint: unique ids per web part, popups, site theme', 'components/setup/spfluentprovider.md'],
      ['CustomPropertyPane', 'SPFx', 'Any React component as a field in the web part property pane', 'components/setup/custompropertypane.md'],
    ],
  },
  {
    title: 'Formatting',
    columns: ['Component', 'Type', 'Description'],
    rows: [
      ['SpFormatter', 'SharePoint', 'SharePoint column and view formatting JSON', 'components/formatting/spformatter.md'],
    ],
  },
  {
    title: 'Pickers',
    intro: 'The SharePoint pickers are built on the Fluent UI v9 `TagPicker` and accept its props (size, appearance, disabled, positioning, inline). Selection: `selectedOptions` / `defaultSelectedOptions` with option objects and `onOptionSelect(ev, { optionValue, selectedOptions })`; popup: `open` / `defaultOpen` / `onOpenChange`.',
    columns: ['Component', 'Type', 'Description'],
    rows: [
      ['SpPeoplePicker', 'SharePoint', 'Search people and groups, with suggestions (me, my manager), single or multiple', 'components/pickers/sppeoplepicker.md'],
      ['SpLookupPicker', 'SharePoint', 'Lookup values from another list, searched while typing', 'components/pickers/splookuppicker.md'],
      ['SpTaxonomyPicker', 'SharePoint', 'Managed metadata with term tree and search', 'components/pickers/sptaxonomypicker.md'],
      ['SpListItemPicker', 'SharePoint', 'Items of any list by ID or title', 'components/pickers/splistitempicker.md'],
      ['SpSitePicker', 'SharePoint', 'Search sites (followed sites and Microsoft Graph search)', 'components/pickers/spsitepicker.md'],
      ['SpTeamPicker', 'Microsoft 365', 'Search and select Microsoft Teams', 'components/pickers/spteampicker.md'],
      ['SpLocationPicker', 'Microsoft 365', 'Meeting locations and addresses', 'components/pickers/splocationpicker.md'],
      ['SpFilePicker', 'SharePoint', 'File dialog: browse sites, libraries and folders, filter by file type', 'components/pickers/spfilepicker.md'],
      ['DateTimePicker', 'Input', 'Date and time in one field', 'components/pickers/datetimepicker.md'],
      ['DateRangePicker', 'Input', 'Date range with a two-month calendar, also as inline calendar', 'components/pickers/daterangepicker.md'],
      ['TimePicker', 'Input', 'Time with a scrollable clock, 24 or 12 hours, optional seconds', 'components/pickers/timepicker.md'],
      ['TimeRangePicker', 'Input', 'Start and end time, end never before start', 'components/pickers/timerangepicker.md'],
      ['CountryPicker', 'Input', 'Country with flag, searchable', 'components/pickers/countrypicker.md'],
      ['FluentIconsPicker', 'Input', 'Search all Fluent UI icons, returns the icon name', 'components/pickers/fluenticonspicker.md'],
      ['SmartColorPicker', 'Color', 'Solid color or gradient, with theme colors, presets and copy/paste', 'components/pickers/smartcolorpicker.md'],
      ['ThemeColorPicker', 'Color', 'Swatches of the Fluent theme colors (token, follows light and dark)', 'components/pickers/themecolorpicker.md'],
      ['AnglePicker', 'Color', 'Dial for an angle, e.g. the direction of a gradient', 'components/pickers/anglepicker.md'],
    ],
  },
  {
    title: 'Selects',
    intro: 'Dropdowns that load their options from SharePoint. All are Fluent UI v9 `Combobox` (SpSiteGroupSelect: `List`) and accept its props (size, appearance, multiselect, ...). Selection: `selectedOptions` / `defaultSelectedOptions` with option objects and `onOptionSelect(ev, { optionValue, selectedOptions })`.',
    columns: ['Component', 'Type', 'Description'],
    rows: [
      ['SpListSelect', 'SharePoint', 'Lists and libraries of a site, also multiselect and filter', 'components/selects/splistselect.md'],
      ['SpListViewSelect', 'SharePoint', 'Views of a list', 'components/selects/splistviewselect.md'],
      ['SpColumnSelect', 'SharePoint', 'Columns of a list or view, with an icon per field type', 'components/selects/spcolumnselect.md'],
      ['SpContentTypeSelect', 'SharePoint', 'Content types of a list', 'components/selects/spcontenttypeselect.md'],
      ['SpSiteGroupSelect', 'SharePoint', 'SharePoint groups of the site (checkboxes)', 'components/selects/spsitegroupselect.md'],
    ],
  },
  {
    title: 'Inputs',
    columns: ['Component', 'Type', 'Description'],
    rows: [
      ['SpListItemComments', 'SharePoint', 'Comments of a list item: read, add, edit, delete, @mentions', 'components/inputs/splistitemcomments.md'],
      ['PhoneNumberInput', 'Input', 'Phone number with country and international formatting', 'components/inputs/phonenumberinput.md'],
      ['SpUrlInput', 'SharePoint', 'Hyperlink column: address and display text, value is { Url, Description }', 'components/inputs/spurlinput.md'],
      ['CurrencyInput', 'Input', 'Amount with currency, formatted for the locale, value is a number', 'components/inputs/currencyinput.md'],
      ['FluentEditor', 'Input', 'Rich text editor in Fluent UI v9 style, returns HTML', 'components/inputs/fluenteditor.md'],
      ['CodeInput', 'Input', 'Code editor (CodeMirror 6) for JSON, JavaScript, CSS, HTML and more', 'components/inputs/codeinput.md'],
      ['GradientSlider', 'Color', 'Slider with draggable color stops', 'components/inputs/gradientslider.md'],
      ['ColorHexInput', 'Color', 'Hex color field with validation', 'components/inputs/colorhexinput.md'],
    ],
  },
  {
    title: 'Display',
    columns: ['Component', 'Type', 'Description'],
    rows: [
      ['FileIcon', 'Icon', 'Office file type icon for a file name (16 to 96 px)', 'components/display/fileicon.md'],
      ['FluentIconRenderer', 'Icon', 'Any Fluent icon by name, loaded on demand', 'components/display/fluenticonrenderer.md'],
      ['PhoneNumber', 'Text', 'Phone number with the flag of its country', 'components/display/phonenumber.md'],
      ['SpUrl', 'SharePoint', 'Hyperlink column as a link (read only)', 'components/display/spurl.md'],
      ['Currency', 'Text', 'Amount formatted as currency (read only)', 'components/display/currency.md'],
      ['ColorPreview', 'Color', 'Color swatch with title', 'components/display/colorpreview.md'],
      ['GraphPersona', 'Microsoft 365', 'Persona with photo and presence, profile card on hover', 'components/display/graphpersona.md'],
      ['GraphPersonaCard', 'Microsoft 365', 'Profile card: contact, manager, direct reports', 'components/display/graphpersonacard.md'],
      ['GraphPersonaPopover', 'Microsoft 365', 'Profile card on hover over any element', 'components/display/graphpersonapopover.md'],
    ],
  },
  {
    title: 'AI',
    intro: 'Optional. Wrap your app in [AiProvider](components/ai/aiprovider.md) with an `AiClient`; without it the AI components render nothing. Adapters: `createBackendAiClient` (your own backend, recommended in SharePoint: the key stays on the server), `createAzureOpenAiClient`, `createAnthropicAiClient` (Claude, with server-side fallback on by default).',
    columns: ['Component', 'Type', 'Description'],
    rows: [
      ['AiProvider', 'Setup', 'Connects the AI features with your model: own backend, Azure OpenAI or Claude', 'components/ai/aiprovider.md'],
      ['AiFormatterGenerator', 'SharePoint', 'Describe a column format in words, get SharePoint formatting JSON with live preview', 'components/ai/ai-features.md#aiformattergenerator'],
      ['AiTextMenu', 'Input', 'Improve, shorten, summarize, fix spelling or translate (de, en, pl, it, es, fr) a text or HTML', 'components/ai/ai-features.md#aitextmenu'],
      ['FluentEditor AI button', 'Input', 'The same text actions in the editor ribbon, with undo', 'components/ai/ai-features.md#fluenteditor-with-ai-button'],
      ['generateFormatter, aiTextAction', 'Function', 'The same features without UI', ''],
    ],
  },
  {
    title: 'Utilities',
    columns: ['Component', 'Type', 'Description'],
    rows: [
      ['EyeDropper', 'Color', 'Pick a color from the screen (Chrome, Edge)', 'components/utilities/eyedropper.md'],
      ['ThemeSwitch', 'Display', 'Switch between light and dark theme', 'components/utilities/themeswitch.md'],
    ],
  },
  {
    title: 'Functions and hooks',
    intro: 'Only the helpers the components need.',
    columns: ['Area', 'Functions'],
    rows: [
      ['SharePoint', 'searchSpUsers, getSpUserId, searchSpListItem, getListLookupItems, getExtendedListFormData, getSpListRowId, ensureFile, getSpErrorMessage'],
      ['Microsoft Graph', 'getMyManager, getDirectReports, getSearchedSites, getFileFromOnedrive'],
      ['Context', 'getWebOrigin, spTimezoneToIANA, sharePointToFluentV9Theme'],
      ['Date and time', 'isValidDate, isSameDay, dateToUTCDate, getTimezoneOffset, getDateTimeValues, setDateTimeValues, getTimeValues, minMaxTime, useTimeValuesState'],
      ['Files', 'fileToArrayBuffer, readFileAsync, getFileExtension'],
      ['Other', 'removeNonNumericChars, unescapeHtml, uniqueValueFromArray'],
    ],
  },
];

/** Components are listed alphabetically in every section, "Getting started" stays on top */
const compare = ([a], [b]) => (b === 'Getting started') - (a === 'Getting started') || a.localeCompare(b, 'en', { sensitivity: 'base' });

module.exports = sections.map((s) => (s.columns[0] === 'Component' ? { ...s, rows: [...s.rows].sort(compare) } : s));
