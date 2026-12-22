import { makeStyles, mergeClasses, SlotClassNames, tokens } from '@fluentui/react-components'

import { CodeInputSlots, CodeInputState } from './CodeInput.types'

export const codeInputClassNames: SlotClassNames<CodeInputSlots> & { editor: string } = {
    root: 'fui-CodeInput',
    languageDropdown: 'fui-CodeInput__languageDropdown',
    clearButton: 'fui-CodeInput__clearButton',
    editor: 'fui-CodeInput__editor',
}

const useStyles = makeStyles({
    root: {
        display: 'grid', 
        alignItems: 'center', 
        gridTemplateColumns: '1fr',
        width: '100%'
    },
    header: {
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        width: '100%',
        padding: tokens.spacingVerticalNone,
    },
    editor: {
        color: 'black',
        border: `1px solid ${tokens.colorNeutralStroke1}`,
        borderRadius: tokens.borderRadiusMedium,
        overflow: 'auto',
        width: '100%',
        '& .cm-scroller': {
            borderRadius: tokens.borderRadiusMedium,
        },
        '& .cm-focused ': {
            outline: 'none',
        },
        '::-webkit-scrollbar': {
            width: '5px',
            height: '5px'
        },
        /* Track */
        '& ::-webkit-scrollbar-track': {
            marginTop: '20px',
            marginBottom: '20px',
            backgroundColor: 'transparent'
        },
        /* Handle */
        '& ::-webkit-scrollbar-thumb': {
            border: '1px solid ' + tokens.colorNeutralStrokeAccessible,
            backgroundColor: tokens.colorNeutralStrokeAccessible,
            borderRadius: '5px'
        },
        /* Handle on hover */
        '& ::-webkit-scrollbar-thumb:hover': {
            backgroundColor: tokens.colorNeutralStrokeAccessibleHover
        },
    },
    languageDropdown: {
        // Fluent's default is 250px, which puts the chevron far away from the short language name
        minWidth: '120px',
        borderBottom: 'none',
        '::after': {
            display: 'none'
        }
    }
})

/** Classes of the header row, used by CodeInput.tsx */
export const useCodeInputInnerStyles = useStyles

/** Apply styling to the CodeInput slots based on the state */
export const useCodeInputStyles = (state: CodeInputState): CodeInputState => {
    const classes = useStyles()
    state.root.className = mergeClasses(codeInputClassNames.root, classes.root, state.root.className)
    if (state.languageDropdown) state.languageDropdown.className = mergeClasses(codeInputClassNames.languageDropdown, classes.languageDropdown, state.languageDropdown.className)
    if (state.clearButton) state.clearButton.className = mergeClasses(codeInputClassNames.clearButton, state.clearButton.className)
    state.editorClassName = mergeClasses(codeInputClassNames.editor, classes.editor)
    return state
}
