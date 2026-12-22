import { isValidDate } from '@/utilities'
import { TimeValues } from '@/utilities/Time/types'

export const setDateTimeValues = (date: Date, values: TimeValues): Date => {
    const newDate = new Date(date)

    if (!isValidDate(date) ) {
        return undefined
    }
    
    newDate.setHours(values.hours ?? newDate.getHours(), values.minutes ?? newDate.getMinutes(), values.seconds ?? newDate.getSeconds())

    return newDate
}