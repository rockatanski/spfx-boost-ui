import * as React from 'react'

import { Theme } from '@fluentui/react-components'
import { ThemeContext_unstable } from '@fluentui/react-shared-contexts'
import { TinyColor } from '@ctrl/tinycolor'

/** true when the page background of the Fluent theme is dark, also for own themes and site themes */
export const isDarkFluentTheme = (theme: Partial<Theme> | undefined): boolean => {
    const background = theme?.colorNeutralBackground1
    return !!background && new TinyColor(background).isDark()
}

/** Is the surrounding (Sp)FluentProvider dark? For parts that take no Fluent tokens, e.g. the code editor */
export const useIsDarkTheme = (): boolean => isDarkFluentTheme(React.useContext(ThemeContext_unstable))
