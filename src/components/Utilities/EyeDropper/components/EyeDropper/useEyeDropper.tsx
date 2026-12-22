import * as React from 'react'

import { Button } from '@fluentui/react-components'
import { mergeCallbacks, slot, useEventCallback } from '@fluentui/react-utilities'
import { EyedropperFilled } from '@fluentui/react-icons'

import { useEyeDropperApi } from '../../utils/useEyeDropperApi'
import { EyeDropperProps, EyeDropperState } from './EyeDropper.types'
import boostUiStrings from 'BoostUiStrings'

export const useEyeDropper = (props: EyeDropperProps, ref: React.Ref<HTMLButtonElement | HTMLAnchorElement>): EyeDropperState => {
    const { onChange, onClick, disabled, appearance = 'subtle', ...buttonProps } = props
    const { open, supported, busy } = useEyeDropperApi()

    const pick = useEventCallback(async (ev: React.MouseEvent<HTMLButtonElement | HTMLAnchorElement>) => {
        const hex = await open()
        if (hex) onChange?.(ev, { value: hex })
    })

    const root = slot.always<EyeDropperState['root']>(
        {
            ref,
            appearance,
            'aria-label': boostUiStrings.EyeDropper.label,
            icon: <EyedropperFilled fontSize={20} />,
            ...buttonProps,
            disabled: disabled || busy,
            onClick: mergeCallbacks(pick, onClick as any),
        } as any,
        { elementType: Button },
    )

    return { components: { root: Button }, root, supported }
}
