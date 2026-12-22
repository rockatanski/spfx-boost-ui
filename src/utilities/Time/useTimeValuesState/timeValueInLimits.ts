import { TIME_LIMITS_24 } from '@/utilities/Time/contants'
import { minMaxTime } from '@/utilities/Time/minMaxTime'
import { TimeValues } from '@/utilities/Time/types'

export const timeValueInLimits = (values: TimeValues, min: TimeValues, max: TimeValues) => {

    const newValues = (min !== undefined || max !== undefined) ?
      {
        hours: minMaxTime(values?.hours, min?.hours ?? 0, max?.hours ?? TIME_LIMITS_24.hours),
        minutes: minMaxTime(values?.minutes, min?.minutes ?? 0, max?.minutes ?? TIME_LIMITS_24.minutes),
        seconds: minMaxTime(values?.seconds, min?.seconds ?? 0, max?.seconds ?? TIME_LIMITS_24.seconds),
      }
      : 
      values
    
    return newValues
  
}
