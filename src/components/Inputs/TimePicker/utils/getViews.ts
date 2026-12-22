import { TimeView, TimeView12Hours } from "@/components/Inputs/DigitalClock/components/DigitalClock/DigitalClock.types"

export const getViews = (views: TimeView[], use12Hours: boolean): TimeView12Hours[] => {
    const internalViews: TimeView12Hours[] = [
        views.includes('hours') ? 'hours' : undefined,
        views.includes('minutes') ? 'minutes': undefined,
        views.includes('seconds') ? 'seconds' : undefined,
    ]

    if (use12Hours) {
        internalViews.push('ampm')
    }

    return internalViews.filter(view => view !== undefined)
}