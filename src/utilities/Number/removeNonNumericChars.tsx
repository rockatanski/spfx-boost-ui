/**
 * Removes all characters except numbers, the locale decimal separator, and minus sign.
 * @param value - The input string to clean
 * @param locale - The locale to determine the decimal separator (default is 'en-US')
 * @returns The cleaned string containing only digits, decimal separator, and minus
 */

export const removeNonNumericChars = (value: string, locale: string = 'en-US'): string => {
    const separator = new Intl.NumberFormat(locale).format(0.1).split('')[1]

    const regex = new RegExp(`[^0-9${separator}\\-]`, 'g')
    const cleanString = value.replace(regex, '')

    return cleanString.replace(separator, '.')
}