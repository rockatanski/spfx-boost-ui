/** @jsxRuntime automatic */
/** @jsxImportSource @fluentui/react-jsx-runtime */

import * as React from 'react'

import { ForwardRefComponent } from '@fluentui/react-components'
import { assertSlots } from '@fluentui/react-utilities'
import CodeMirror from '@uiw/react-codemirror'
import { javascript } from '@codemirror/lang-javascript'
import { json } from '@codemirror/lang-json'
import { html } from '@codemirror/lang-html'
import { css } from '@codemirror/lang-css'
import { sql } from '@codemirror/lang-sql'
import { python } from '@codemirror/lang-python'

import { CodeInputProps, CodeInputSlots } from './CodeInput.types'
import { useCodeInput } from './useCodeInput'
import { useCodeInputInnerStyles, useCodeInputStyles } from './useCodeInputStyles.styles'

const LANGUAGE_EXTENSIONS = {
    javascript: javascript(),
    typescript: javascript({ typescript: true }),
    json: json(),
    html: html(),
    css: css(),
    sql: sql(),
    python: python(),
}

/** Code editor (CodeMirror) with syntax highlighting for JSON, JavaScript, TypeScript, HTML, CSS, SQL and Python */
export const CodeInput: ForwardRefComponent<CodeInputProps> = React.forwardRef((props, ref) => {
    const state = useCodeInput(props, ref)
    useCodeInputStyles(state)
    const classes = useCodeInputInnerStyles()

    assertSlots<CodeInputSlots>(state)

    const extension = LANGUAGE_EXTENSIONS[state.language]

    return (
        <state.root>
            {(state.languageDropdown || state.clearButton) && (
                <div className={classes.header}>
                    {state.languageDropdown && <state.languageDropdown />}
                    {state.clearButton && <state.clearButton />}
                </div>
            )}
            <CodeMirror
                readOnly={state.readOnly || state.disabled}
                editable={!state.disabled}
                value={state.value}
                height={state.height}
                theme={state.theme}
                className={state.editorClassName}
                extensions={extension ? [extension] : []}
                onChange={state.onEditorChange}
            />
        </state.root>
    )
})

CodeInput.displayName = 'CodeInput'
