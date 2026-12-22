import * as React from 'react'
import { Input } from '@fluentui/react-components'
import { GlobeRegular, TextFieldRegular } from '@fluentui/react-icons'
import { slot, useControllableState } from '@fluentui/react-utilities'

import boostUiStrings from 'BoostUiStrings'
import type { SpUrlType } from '@/utilities/Sp/Types/SpFields.types'

import { updateSpUrlValue } from '../../utils/updateSpUrlValue'
import { SpUrlInputProps, SpUrlInputState } from './SpUrlInput.types'

/**
 * Create the state required to render SpUrlInput.
 */
export const useSpUrlInput = (props: SpUrlInputProps, ref: React.Ref<HTMLInputElement>): SpUrlInputState => {
  const {
    value: controlledValue,
    defaultValue,
    onChange,
    showDescription = true,
    size,
    appearance,
    disabled,
    required,
    url,
    description,
    ...rest
  } = props

  const strings = boostUiStrings.SpUrlInput
  const [value, setValue] = useControllableState<SpUrlType | null>({ state: controlledValue, defaultState: defaultValue, initialState: null })

  const change = (part: 'Url' | 'Description') => (ev: React.ChangeEvent<HTMLInputElement>, data: { value: string }) => {
    const next = updateSpUrlValue(value, part, data.value)
    setValue(next)
    onChange?.(ev, { value: next })
  }

  const common = { size, appearance, disabled }

  return {
    components: { root: 'div', url: Input, description: Input },
    root: slot.always(rest, { elementType: 'div' }),
    url: slot.always(url, {
      defaultProps: {
        ...common,
        ref,
        type: 'url',
        required,
        placeholder: strings.urlPlaceholder,
        contentBefore: React.createElement(GlobeRegular),
        value: value?.Url ?? '',
        onChange: change('Url'),
      },
      elementType: Input,
    }),
    description: slot.optional(description, {
      renderByDefault: showDescription,
      defaultProps: {
        ...common,
        placeholder: strings.descriptionPlaceholder,
        contentBefore: React.createElement(TextFieldRegular),
        // no display text without a link
        disabled: disabled || (!value?.Url && !value?.Description),
        value: value?.Description ?? '',
        onChange: change('Description'),
      },
      elementType: Input,
    }),
  }
}
