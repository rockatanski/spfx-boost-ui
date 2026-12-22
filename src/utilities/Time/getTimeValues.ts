import { TimeValues, TimeValues12Hours } from "@/utilities/Time/types"

export const getTimeValues = (values: TimeValues12Hours, use12Hours: boolean = false): TimeValues => {
    const hasValues = (values.hours !== undefined || values.minutes !== undefined || values.seconds !== undefined)
  
    const newValues: TimeValues = {
        hours: (values.hours || hasValues) ? Number(values.hours ?? 0) : undefined,
        minutes: (values.minutes || hasValues) ? Number(values.minutes ?? 0) : undefined,
        seconds: (values.seconds || hasValues) ? Number(values.seconds ?? 0) : undefined
    }

    if (use12Hours && hasValues) {
        if (values.ampm === 'pm') {
            const pmHours = values.hours >= 12 ? 0 : values.hours + 12
            newValues.hours = pmHours

        } else if (values.ampm === 'am' && values.hours === 12) {
            newValues.hours = 0
        }
    }

    return newValues
}