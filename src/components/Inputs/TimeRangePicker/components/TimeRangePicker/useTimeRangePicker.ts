import React from 'react'

import { getIntrinsicElementProps, mergeCallbacks, slot } from '@fluentui/react-components'
import { compareDates } from '@fluentui/react-calendar-compat'
import { useControllableState } from '@fluentui/react-utilities'

import { setDateTimeValues } from '../../../../../utilities/Time/setDateTimeValues'

import { TimePicker } from '../../../TimePicker/components/TimePicker/TimePicker'

import { TimeRangePickerOnChangeData, TimeRangePickerProps, TimeRangePickerState, TimeRangePickerValue } from './TimeRangePicker.types'

import { TimeValues } from '@/utilities/Time/types'
import { getDateTimeValues } from '@/utilities/Time/getDateTimeValues'
import boostUiStrings from 'BoostUiStrings'

export const useTimeRangePicker = (props: TimeRangePickerProps, ref: React.Ref<HTMLDivElement>): TimeRangePickerState => {

    const {
        use12Hours,
        disabled,
        views,
        required,
        value,
        defaultValue,
        direction = 'horizontal',
        onChange,
        startTimePicker: _start,
        endTimePicker: _end,
        ...rest
    } = props
    
    const sharedTimePickerProps = {
        use12Hours,
        disabled,
        views,
        required
    }

    const [dateValues, setDateValues] = useControllableState<TimeRangePickerValue>({
        initialState: { startDate: undefined, endDate: undefined},
        state: value,
        defaultState: defaultValue,
    })

    const onChangeHandler = (ev: React.SyntheticEvent | Event, data: TimeValues, type: 'startDate' | 'endDate') => {
        
        const newValues = {
            startDate: dateValues.startDate ?? new Date(),
            endDate: dateValues.endDate ?? new Date(),
        }

        const changedValues: TimeRangePickerOnChangeData['changedValues'] = [type]

        newValues[type] = setDateTimeValues(newValues[type], data)

        if (type === 'startDate' && newValues.startDate > newValues.endDate) {
            newValues.endDate = newValues.startDate
            changedValues.push('endDate')
        } 

        setDateValues(newValues)

        onChange?.(ev, { value: newValues, changedValues })

    }

    /**
     * Slots
     */
    const rootProps = getIntrinsicElementProps('div', rest as React.HTMLAttributes<HTMLDivElement>)
    
    const rootSlot = slot.always({...rootProps, ref}, {
        elementType: 'div',
        defaultProps: {}
    })

    const startTimePickerSlot = slot.always(props.startTimePicker, {
        elementType: TimePicker,
        defaultProps: {
            ...sharedTimePickerProps,
            'aria-label': boostUiStrings.TimeRangePicker.start,
        } 
    })

    startTimePickerSlot.value = dateValues.startDate ? getDateTimeValues(dateValues.startDate) : undefined
    startTimePickerSlot.onChange = mergeCallbacks(startTimePickerSlot.onChange, (ev, data) => onChangeHandler(ev, data.value, 'startDate'))
    startTimePickerSlot.digitalClock = {
        showClearButton: false
    }

    const endTimePickerSlot = slot.always(props.endTimePicker, {
        elementType: TimePicker,
        defaultProps: {
            ...sharedTimePickerProps,
            'aria-label': boostUiStrings.TimeRangePicker.end,
        } 
    })

    endTimePickerSlot.value = dateValues.endDate ? getDateTimeValues(dateValues.endDate) : undefined
    endTimePickerSlot.min = compareDates(dateValues.startDate , dateValues.endDate) ? 
        getDateTimeValues(new Date(dateValues.startDate)) 
        : 
        undefined

    endTimePickerSlot.onChange = mergeCallbacks(endTimePickerSlot.onChange, (ev, data) => onChangeHandler(ev, data.value, 'endDate'))
    endTimePickerSlot.digitalClock = {
        showClearButton: false
    }

    const state: TimeRangePickerState = {
        root: rootSlot,
        startTimePicker: startTimePickerSlot,
        endTimePicker: endTimePickerSlot,
        direction,
        components: {root: 'div', startTimePicker: TimePicker, endTimePicker: TimePicker}
    }

    return state
}