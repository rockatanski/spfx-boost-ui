

import { TIME_LIMITS_24, TIME_LIMITS_MIN } from '@/utilities/Time/contants'
import { TimeValues } from '@/utilities/Time/types'

export const getCurrentTimeLimits = (values: TimeValues, min: TimeValues, max: TimeValues) => {

    const minLimit = {...TIME_LIMITS_MIN}
    const maxLimit = {...TIME_LIMITS_24}

    if (min !== undefined && values) {
        minLimit.hours = min.hours
   
        if (values.hours === min.hours) {
            minLimit.minutes = min.minutes

            if (values.minutes === min.minutes) {
                minLimit.seconds = min.seconds
            }
        }

    }

    if (max !== undefined && values) {
        maxLimit.hours = max.hours

        if (values.hours === max.hours) {
            maxLimit.minutes = max.minutes

            if (values.minutes === max.minutes) {
                maxLimit.seconds = max.seconds
            }
        }
   
    }

    return {
        min: minLimit,
        max: maxLimit
    }
}