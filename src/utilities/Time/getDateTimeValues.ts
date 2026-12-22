import { isValidDate } from '@/utilities'
import { TimeValues } from './types'


export const getDateTimeValues = (date: Date): TimeValues => {

    return !isValidDate(date) ? 
        {
            hours: undefined,
            minutes: undefined,
            seconds: undefined
        }
        :
        {
            hours: date.getHours() ?? 0,
            minutes: date.getMinutes() ?? 0,
            seconds: date.getSeconds() ?? 0
        }
}