export const formatSection = (value: number | string) => {
    return String(value).padStart(2, '0')
}