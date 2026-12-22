export const getBrowserLanguage = (): string => {
    if (typeof window === 'undefined') {
        return 'en-US' // Default to English if window is not available
    }
    const languages = window.navigator.languages

    if (languages && languages.length > 0) {
        const foundLanguage = languages.findIndex(lang => lang.length >= 4)
        if (foundLanguage !== -1) {
            return languages[foundLanguage]
        }
        return 'en-US' 
    }
    
    return 'en-US'
}