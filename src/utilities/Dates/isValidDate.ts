export const isValidDate = (dateString: string | Date): boolean => {
    const date = dateString === null ? 'Invalid Date' : new Date(dateString)
    
    return date.toString() !== 'Invalid Date'
}