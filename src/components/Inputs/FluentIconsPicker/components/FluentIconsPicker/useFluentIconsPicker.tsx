import * as React from 'react'

import { TagPickerControl, TagPickerInput, TagPickerList, TagPickerProps } from '@fluentui/react-components'
import { slot, useControllableState } from '@fluentui/react-utilities'

import { FluentIconsPickerProps, FluentIconsPickerState } from './FluentIconsPicker.types'
import boostUiStrings from 'BoostUiStrings'

export const useFluentIconsPicker = (props: FluentIconsPickerProps, ref: React.Ref<HTMLDivElement>): FluentIconsPickerState => {
    const {
        selectedOptions: controlledSelected,
        defaultSelectedOptions,
        onOptionSelect,
        open: controlledOpen,
        defaultOpen,
        onOpenChange,
        appearance,
        size,
        disabled,
        positioning,
        inline,
        iconTypes = ['regular', 'filled'],
        input: _input,
        list: _list,
        ...controlProps
    } = props

    const [selectedOptions, setSelectedOptions] = useControllableState<string[]>({ state: controlledSelected, defaultState: defaultSelectedOptions, initialState: [] })
    const [open, setOpen] = useControllableState<boolean>({ state: controlledOpen, defaultState: defaultOpen, initialState: false })
    const [query, setQuery] = React.useState('')

    const tagPickerProps: Omit<TagPickerProps, 'children'> = {
        appearance,
        size,
        disabled,
        positioning,
        inline,
        open,
        selectedOptions,
        onOpenChange: (ev, data) => {
            if (!data.open) setQuery('')
            setOpen(data.open)
            onOpenChange?.(ev, { open: data.open })
        },
        onOptionSelect: (ev, data) => {
            // single selection: the last clicked icon, or nothing when the selected icon is clicked again
            const next = data.value && data.value !== selectedOptions[0] ? [data.value] : []
            setSelectedOptions(next)
            onOptionSelect?.(ev, { optionValue: data.value, selectedOptions: next })
        },
    }

    const input = slot.always(props.input, { defaultProps: { 'aria-label': boostUiStrings.FluentIconsPicker.searchLabel }, elementType: TagPickerInput })
    input.onChange = (ev: React.ChangeEvent<HTMLInputElement>) => setQuery(ev.target.value)

    return {
        components: { root: TagPickerControl, input: TagPickerInput, list: TagPickerList },
        root: slot.always({ ref, ...controlProps } as FluentIconsPickerState['root'], { elementType: TagPickerControl }),
        input,
        list: slot.always(props.list, { elementType: TagPickerList }),
        tagPickerProps,
        selectedIcon: selectedOptions[0],
        open,
        query,
        iconTypes,
    }
}
