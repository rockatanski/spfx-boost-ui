import type { Button, ComponentProps, ComponentState, Dropdown, Slot } from '@fluentui/react-components'
import type { ReactCodeMirrorProps } from '@uiw/react-codemirror'

export type CodeInputLanguage = 'json' | 'javascript' | 'typescript' | 'html' | 'css' | 'sql' | 'python'

export type CodeInputSlots = {
    root: NonNullable<Slot<'div'>>;
    /** Language selector in the header */
    languageDropdown?: Slot<typeof Dropdown>;
    /** "Delete" button in the header */
    clearButton?: Slot<typeof Button>;
}

export type CodeInputOnChangeData = { value: string }
export type CodeInputOnLanguageChangeData = { value: CodeInputLanguage }

export type CodeInputProps = Omit<ComponentProps<Partial<CodeInputSlots>>, 'value' | 'defaultValue' | 'onChange'> & {
    /** Code, controlled */
    value?: string;
    /** Code, uncontrolled */
    defaultValue?: string;
    /** ev is null for edits in the editor (CodeMirror has no React event) */
    onChange?: (ev: React.SyntheticEvent | null, data: CodeInputOnChangeData) => void;
    /** Syntax highlighting, controlled */
    language?: CodeInputLanguage;
    /** Syntax highlighting, uncontrolled. @default 'json' */
    defaultLanguage?: CodeInputLanguage;
    onLanguageChange?: (ev: React.SyntheticEvent, data: CodeInputOnLanguageChangeData) => void;
    /** Editor height. @default '200px' */
    height?: string;
    disabled?: boolean;
    /** Read only, without header */
    readOnly?: boolean;
    /**
     * CodeMirror theme, follows the Fluent theme when not set
     * @default light or dark
     */
    theme?: ReactCodeMirrorProps['theme'];
}

export type CodeInputState = ComponentState<CodeInputSlots> & Pick<CodeInputProps, 'height' | 'disabled' | 'readOnly' | 'theme'> & {
    value: string;
    language: CodeInputLanguage;
    editorClassName: string;
    onEditorChange: (value: string) => void;
}
