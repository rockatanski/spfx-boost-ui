import * as React from 'react'
import { useSpComponentContext } from '@/services'
import { getIntrinsicElementProps, slot, useControllableState } from '@fluentui/react-utilities'

import { SpFilePickerProps, SpFilePickerState, SpFilePickerValue } from './SpFilePicker.types'
import { resolveSpFile } from '../../utils/spFilePickerApi'
import { getSpFileFromUrl, normalizeSpFileUrl } from '../../utils/spFilePickerLocation'

/**
 * Create the state required to render SpFilePicker.
 */
export const useSpFilePicker = (props: SpFilePickerProps, ref: React.Ref<HTMLDivElement>): SpFilePickerState => {
  const { context } = useSpComponentContext(props)
  const {
    context: contextProp,
    web,
    accept,
    showNotAccepted,
    value: controlledValue,
    defaultValue,
    onChange,
    open: controlledOpen,
    defaultOpen,
    onOpenChange,
    dialogTitle,
    placeholder,
    disabled,
    readOnly,
    ...rest
  } = props

  const [value, setValueState] = useControllableState<string | undefined>({ state: controlledValue, defaultState: defaultValue, initialState: undefined })
  const [open, setOpenState] = useControllableState<boolean>({ state: controlledOpen, defaultState: defaultOpen, initialState: false })
  const [file, setFile] = React.useState<SpFilePickerValue | undefined>(undefined)
  const [resolving, setResolving] = React.useState(false)

  /**
   * Url without file info (default / controlled value) -> load web, library and folders
   */
  React.useEffect(() => {
    if (!value) {
      setFile(undefined)
      return
    }
    if (file && normalizeSpFileUrl(file.url) === normalizeSpFileUrl(value)) return

    let canceled = false
    setResolving(true)

    resolveSpFile(context, value)
      .catch(error => {
        console.warn('SpFilePicker: failed to resolve file', value, error)
        return getSpFileFromUrl(value)
      })
      .then(resolved => {
        if (canceled) return
        setFile(resolved)
        setResolving(false)
      })

    return () => { canceled = true }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [value])

  const setValue: SpFilePickerState['setValue'] = (ev, url, selectedFile) => {
    setFile(selectedFile)
    setValueState(url)
    onChange?.(ev, { value: url, file: selectedFile })
  }

  const setOpen: SpFilePickerState['setOpen'] = (ev, next) => {
    setOpenState(next)
    if (next !== open) onOpenChange?.(ev, { open: next })
  }

  return {
    components: { root: 'div' },
    root: slot.always(getIntrinsicElementProps('div', { ref, ...rest }), { elementType: 'div' }),
    context: contextProp,
    web,
    accept,
    showNotAccepted,
    dialogTitle,
    placeholder,
    disabled,
    value,
    file,
    resolving,
    canChange: !disabled && !readOnly,
    open,
    setOpen,
    setValue,
  }
}
