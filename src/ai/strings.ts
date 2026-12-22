import boostUiStrings from 'BoostUiStrings';

/** UI texts of the AI components (from the SPFx localized resource BoostUiStrings, key "Ai"). */
export type AiStrings = BoostUiStringsProps['Ai'];

/** Texts of the AI components. Single texts can be overridden with the `strings` prop of the components. */
export const getAiStrings = (): AiStrings => boostUiStrings.Ai;
