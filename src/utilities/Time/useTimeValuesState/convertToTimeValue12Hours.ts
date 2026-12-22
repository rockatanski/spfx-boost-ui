import { TimeValues, TimeValues12Hours } from "@/utilities/Time/types"

export const convertToTimeValue12Hours = (timeValues: TimeValues): TimeValues12Hours => {
    const newValues: TimeValues12Hours = {
        hours: timeValues.hours,
        minutes: timeValues.minutes,
        seconds: timeValues.seconds,
    }

    if (timeValues.hours === undefined) {
        newValues.ampm = undefined
    } else if (timeValues.hours > 12) {
        newValues.hours = timeValues.hours % 12
        newValues.ampm = 'pm'
    } else if (timeValues.hours === 12) {
        newValues.hours = 0
        newValues.ampm = 'pm'
    } else {
        newValues.ampm = 'am'
    }
    
    return newValues

}