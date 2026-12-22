import * as React from 'react'

import { useControllableState, useEventCallback } from '@fluentui/react-utilities'

import type { OpenChangeHandler } from '@/utilities/common/types/OpenChange'

type PopupVisibilityProps = {
    open?: boolean;
    defaultOpen?: boolean;
    onOpenChange?: OpenChangeHandler;
}

/** open / defaultOpen / onOpenChange(ev, { open }) of a popup. setOpen(open, ev) only notifies on a real change. */
export function usePopupVisibility({ open, defaultOpen = false, onOpenChange }: PopupVisibilityProps) {
    const [isOpen, setIsOpen] = useControllableState({ initialState: false, defaultState: defaultOpen, state: open })

    const setOpen = useEventCallback((next: boolean, ev: React.SyntheticEvent | Event | null = null) => {
        if (next === isOpen) return
        setIsOpen(next)
        onOpenChange?.(ev, { open: next })
    })

    return [isOpen, setOpen] as const
}
