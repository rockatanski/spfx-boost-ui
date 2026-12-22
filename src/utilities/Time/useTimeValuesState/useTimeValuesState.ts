
import { useControllableState } from '@fluentui/react-utilities'

import { convertToTimeValue12Hours } from './convertToTimeValue12Hours'

import { getCurrentTimeLimits } from './getCurrentTimeLimits'
import { timeValueInLimits } from './timeValueInLimits'
import { TimeValues } from '@/utilities/Time/types'
import { INIT_TIME_VALUES, TIME_LIMITS_24, TIME_LIMITS_MIN } from '@/utilities/Time/contants'
import { TimeChangeEvent, TimeValueLimits, UseTimeValuesStateProps, UseTimeValuesStateReturn } from './useTimeValuesState.types'

const defaultTimeLimits = {
    min: {...TIME_LIMITS_MIN},
    max: {...TIME_LIMITS_24}
}

export const useTimeValuesState = (props: UseTimeValuesStateProps): UseTimeValuesStateReturn => {
    const {use12Hours, defaultValue, value, onChange, min = TIME_LIMITS_MIN, max = TIME_LIMITS_24} = props

    const [timeValue, setTimeValue] = useControllableState<TimeValues>({
        initialState: {...INIT_TIME_VALUES},
        state: value,
        defaultState: defaultValue
    })

    const [timeLimits, setTimeLimits] = useControllableState<TimeValueLimits>({
        initialState: defaultTimeLimits,
        state: getCurrentTimeLimits(timeValue, min, max),
        defaultState: undefined
    })
    
    const setValues = (ev: TimeChangeEvent, values: TimeValues) => {
        
        const {min: minLimits, max: maxLimits} = getCurrentTimeLimits(values, min, max)

        const valuesInLimits = timeValueInLimits(values, minLimits, maxLimits)

        setTimeLimits({
            min: minLimits,
            max: maxLimits
        })

        setTimeValue(valuesInLimits)

        onChange?.(ev, { value: valuesInLimits })
     
    }

    const values12Hours = use12Hours ? convertToTimeValue12Hours(timeValue) : undefined

    return {
        values: timeValue, 
        values12Hours, 
        setValues, 
        min: timeLimits.min, 
        max: timeLimits.max
    }
}

