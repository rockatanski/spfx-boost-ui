export const getTokenCssValue = (themeClassName: string,  token: string) => {
    
    const fluentProviderClass = themeClassName.split(' ').find(cn => cn.startsWith('id-fui-FluentProvider'))

    const root = document.querySelector(`.${fluentProviderClass}`) as HTMLElement

    if (token) {
        const tokenVar = token.startsWith('var') ? token.slice(4, token.length - 1) : token

        const tokenCss = tokenVar.startsWith('--') ? tokenVar : `--${tokenVar}`

        return getComputedStyle(root ?? window.document.body).getPropertyValue(tokenCss).trim()
    }

    return undefined

}