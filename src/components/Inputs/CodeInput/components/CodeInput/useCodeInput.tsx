import * as React from 'react'

import { Button, Dropdown, Option } from '@fluentui/react-components'
import { getIntrinsicElementProps, slot, useControllableState } from '@fluentui/react-utilities'


import { useIsDarkTheme } from '../../../../../services/SpFluentProvider/useIsDarkTheme'
import { CodeInputLanguage, CodeInputProps, CodeInputState } from './CodeInput.types'
import boostUiStrings from 'BoostUiStrings'

export const CODE_INPUT_LANGUAGES: CodeInputLanguage[] = ['json', 'javascript', 'typescript', 'html', 'css', 'sql', 'python']

export const useCodeInput = (props: CodeInputProps, ref: React.Ref<HTMLDivElement>): CodeInputState => {
    const {
        value: controlledValue,
        defaultValue,
        onChange,
        language: controlledLanguage,
        defaultLanguage,
        onLanguageChange,
        height = '200px',
        disabled,
        readOnly,
        theme: themeProp,
        languageDropdown: _languageDropdown,
        clearButton: _clearButton,
        ...rootProps
    } = props

    const isDarkTheme = useIsDarkTheme()
    const theme = themeProp ?? (isDarkTheme ? 'dark' : 'light')

    const [value, setValue] = useControllableState<string>({ state: controlledValue, defaultState: defaultValue, initialState: '' })
    const [language, setLanguage] = useControllableState<CodeInputLanguage>({ state: controlledLanguage, defaultState: defaultLanguage, initialState: 'json' })

    const change = (ev: React.SyntheticEvent | null, next: string) => {
        setValue(next)
        onChange?.(ev, { value: next })
    }

    const languageDropdown = slot.optional(props.languageDropdown, {
        renderByDefault: !readOnly,
        defaultProps: {
            size: 'small',
            appearance: 'underline',
            'aria-label': boostUiStrings.CodeInput.language,
            children: CODE_INPUT_LANGUAGES.map((option) => <Option key={option} value={option}>{option}</Option>),
        },
        elementType: Dropdown,
    })
    if (languageDropdown) {
        languageDropdown.value = language
        languageDropdown.selectedOptions = [language]
        languageDropdown.disabled = disabled
        languageDropdown.onOptionSelect = (ev, data) => {
            const next = data.optionValue as CodeInputLanguage
            setLanguage(next)
            onLanguageChange?.(ev, { value: next })
        }
    }

    const clearButton = slot.optional(props.clearButton, {
        renderByDefault: !readOnly,
        defaultProps: { size: 'small', appearance: 'transparent', children: boostUiStrings.Common.delete },
        elementType: Button,
    })
    if (clearButton) {
        clearButton.disabled = disabled
        clearButton.onClick = (ev) => change(ev, '')
    }

    return {
        components: { root: 'div', languageDropdown: Dropdown, clearButton: Button },
        root: slot.always(getIntrinsicElementProps('div', { ref, ...rootProps }), { elementType: 'div' }),
        languageDropdown,
        clearButton,
        value,
        language,
        height,
        disabled,
        readOnly,
        theme,
        editorClassName: '',
        onEditorChange: (next: string) => change(null, next),
    }
}
