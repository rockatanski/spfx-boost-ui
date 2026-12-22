export const formatToLocalString = (date: Date) => date.toLocaleString([], {
    year: 'numeric',
    month: 'numeric',
    day: 'numeric'
}) ?? ''