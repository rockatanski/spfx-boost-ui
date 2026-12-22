import { TimeView12Hours } from "@/components/Inputs/DigitalClock/components/DigitalClock/DigitalClock.types"

import { formatSection } from "./formatSection"
import { TimeValues12Hours } from "@/utilities/Time/types"
import { TIME_PLACEHOLDER } from "@/utilities/Time/contants"

export const getInputText = (views: TimeView12Hours[], values: TimeValues12Hours) => {

    const text = views.map((view, index) => {

      if (view === 'ampm') {
        return ' ' + (values?.[view] ? values[view].toUpperCase() : TIME_PLACEHOLDER[view])
      } else if (view === 'hours' && values?.hours === 0 && values.ampm !== undefined) {
        return '12'
      } else if (index === 0) {
        return formatSection(values?.[view] ?? TIME_PLACEHOLDER[view])
      } else {
        return ':' + formatSection(values?.[view] ?? TIME_PLACEHOLDER[view])
      }

    }).join('')

    return text

}