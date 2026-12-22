import type { IEditor } from 'roosterjs-content-model-types'

export type FluentEditorRibbonProps = {
    editor?: IEditor;
    value?: string | undefined;
    handleChange: () => void;
};