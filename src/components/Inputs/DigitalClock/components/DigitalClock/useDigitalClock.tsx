/** @jsxRuntime automatic */
/** @jsxImportSource @fluentui/react-jsx-runtime */
import React from 'react'

import { slot, mergeCallbacks, Divider, Button, getIntrinsicElementProps } from '@fluentui/react-components'

import { DigitalClockProps, DigitalClockState, TimeView } from './DigitalClock.types'

import { DigitalClockSection } from '../DigitalClockSection/DigitalClockSection'

import { TimeValues12Hours } from '@/utilities/Time/types'

import { TIME_LIMITS_12, TIME_LIMITS_24, TIME_LIMITS_MIN } from '@/utilities/Time/contants'
import { useTimeValuesState } from '../../../../../utilities/Time/useTimeValuesState/useTimeValuesState'
import { getTimeValues } from '../../../../../utilities/Time/getTimeValues'

import { DigitalClockContextValues } from '../../context/DigitalClockContext'

import boostUiStrings from 'BoostUiStrings'

const timeToStep = (time: number, steps: number = 0) => {
    const restTime = time % steps

    return (restTime !== 0) ? time - restTime : time
}

const getOptions = (view: TimeView, steps: number, use12Hours: boolean) => {
    const timeLimits = use12Hours ? TIME_LIMITS_12 : TIME_LIMITS_24

    const mapFunction = (view === 'hours' && use12Hours) ?
        (item, index) => {
            const key = String(index * steps)
            return {
                key,
                text: key === '0' ? '12' : key
            }
        }
        :
        (item, index) => {
            const key = String(index * steps)
            return {
                key,
                text: key
            }
           
        }
    
    const options = Array(timeLimits[view] / steps).fill(undefined).map(mapFunction)

    return options
}

export const useDigitalClock = (props: DigitalClockProps, ref: React.Ref<HTMLDivElement>): DigitalClockState => {

    const {
        strings = boostUiStrings.Time,
        use12Hours = false,
        isMultiSection = true,
        views = ['hours', 'minutes', 'seconds'],
        timeSteps,
        min,
        max,
        value: cValue,
        defaultValue,
        showTimeLabels,
        showNowButton = true,
        showClearButton = true,
        onChange,
        ...restProps
    } = props

    const { 
        hours: hoursSteps = 1, 
        minutes: minutesSteps = 1, 
        seconds: secondsSteps = 1
    } = timeSteps || {}

    const [options] = React.useState(() => getDigitalClockOptions())

    const {values: stateValues, values12Hours, setValues, min: minLimits, max: maxLimits} = useTimeValuesState({
        use12Hours, 
        defaultValue,
        value: cValue,
        onChange,
        min,
        max
    })

    const values: TimeValues12Hours = use12Hours ? values12Hours : stateValues

    function getDigitalClockOptions() {
        return {
            hours: getOptions('hours', hoursSteps, use12Hours),
            minutes: getOptions('minutes', minutesSteps, use12Hours),
            seconds: getOptions('seconds', secondsSteps, use12Hours),
            ampm: [{key: 'am', text: 'AM'}, {key: 'pm', text: 'PM'}],
        }
    }

    // const {min: minValues, max: maxValues} = getCurrentTimeLimits(values, min, max)

    const setTimeValues: DigitalClockContextValues['setTimeValues'] = (ev, section, value) => {
        
        const newValues = getTimeValues(
            {
                ...values,
                [section]: section === 'ampm' ? value.key : Number(value.key)
            }, 
            use12Hours
        )
    
        setValues(ev, newValues)
        
    }

    const goToNow = (ev: React.MouseEvent<HTMLButtonElement> | React.MouseEvent<HTMLAnchorElement>) => {
        const now = new Date()
        const h = views.includes('hours') ? now.getHours() : 0
        const m = views.includes('minutes') ? now.getMinutes() : 0
        const s = views.includes('seconds') ? now.getSeconds() : 0

        const newValues = {
            hours: timeToStep(h, hoursSteps),
            minutes: timeToStep(m, minutesSteps),
            seconds: timeToStep(s, secondsSteps)
        }

        setValues(ev, newValues)
      
    }

    const clearValues = (ev: React.MouseEvent<HTMLButtonElement> | React.MouseEvent<HTMLAnchorElement>) => {
        setValues(ev, TIME_LIMITS_MIN)
    }

    /*Slots */
    const rootSlot = slot.always(
        getIntrinsicElementProps<React.HTMLAttributes<HTMLDivElement>>('div', 
            {
                ref,
                ...restProps,
            }
        ), 
        { elementType: 'div'}
    )

    const sectionsSlot = slot.always(props.sections, {
        elementType: 'div',
        defaultProps: {
            style: {
                height: 250
            }
        }
    })

    if (!sectionsSlot.children) {
        if (isMultiSection) {
            sectionsSlot.children = (
            <>
                {views.map((view) => {
                    return (
                        <DigitalClockSection 
                        key={view}
                        type={view} 
                        options={options[view]}
                        showLabel={showTimeLabels}
                        />
                    )
                })}
                {use12Hours && 
                    <DigitalClockSection 
                    type='ampm' 
                    options={options.ampm}
                    />
                }
            </>
            )
        } else {
            sectionsSlot.children = [
                <DigitalClockSection type='hours' options={options.hours} />
            ]
        }
    }

    const dividerSlot = slot.optional(props.divider, {
        elementType: Divider,
        defaultProps: {},
        renderByDefault: true
    })

    const nowButtonSlot = slot.optional(props.nowButton, {
        elementType: Button,
        defaultProps: {
            children: boostUiStrings.Time.selectNow,
            'aria-label': boostUiStrings.Time.selectNow,
            disabled: min !== undefined || max !== undefined
        },
        renderByDefault: true
    })

    nowButtonSlot.appearance = nowButtonSlot.appearance ?? 'transparent'
    nowButtonSlot.size = nowButtonSlot.size ?? 'small'
    nowButtonSlot.onClick = mergeCallbacks(nowButtonSlot.onClick as React.MouseEventHandler<HTMLButtonElement>, goToNow)
    
    const clearButtonSlot = slot.optional(props.clearButton, {
        elementType: Button,
        defaultProps: {
            children: boostUiStrings.Common.reset,
            'aria-label': boostUiStrings.Common.reset,
            size: 'small',
            appearance: 'transparent'
        },
        renderByDefault: true
    })

    clearButtonSlot.onClick = mergeCallbacks(clearButtonSlot.onClick as React.MouseEventHandler<HTMLButtonElement>, clearValues)

    const state: DigitalClockState = {
        contextValues: {
            strings,
            values,
            options,
            use12Hours,
            isMultiSection,
            setTimeValues,
            min: minLimits,
            max: maxLimits
        },
        showNowButton,
        showClearButton,
        root: rootSlot,
        sections: sectionsSlot,
        divider: dividerSlot,
        nowButton: nowButtonSlot,
        clearButton: clearButtonSlot,
        components: {root: 'div', sections: 'div', nowButton: Button, clearButton: Button, divider: Divider}
    }

    return state
        
}