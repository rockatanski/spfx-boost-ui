import React, { useRef, useLayoutEffect } from 'react'

import {
    mergeCallbacks,
    useEventCallback,
    useId,
    useMergedRefs,
    useOnClickOutside,
    useOnScrollOutside,
    slot,
} from '@fluentui/react-utilities'

import { ArrowLeft, ArrowRight, ArrowDown, ArrowUp, Backspace, Delete, Escape, Enter } from '@fluentui/keyboard-keys'

import { Input, InputProps, useFluent } from '@fluentui/react-components'

import { TimerRegular } from '@fluentui/react-icons'

import { TimePickerEvents, TimePickerProps, TimePickerState } from './TimePicker.types'

import { usePopupPositioning } from '../../../DateTimePicker/utils/usePopupPositioning'
import { usePopupVisibility } from '../../../DateTimePicker/utils/usePopupVisibility'

import { useTimeValuesState } from '../../../../../utilities/Time/useTimeValuesState/useTimeValuesState'
import { getTimeValues } from '../../../../../utilities/Time/getTimeValues'
import { getViews } from '../../utils/getViews'
import { getInputText } from '../../utils/getInputText'
import { getViewIndex } from '../../utils/getViewIndex'
import { getValueFromText } from '../../utils/getValueFromText'
import { getSelectionRange } from '../../utils/getSelectionRange'
import { DigitalClock } from '@/components/Inputs/DigitalClock/components/DigitalClock/DigitalClock'
import { DigitalClockProps, TimeView12Hours } from '@/components/Inputs/DigitalClock/components/DigitalClock/DigitalClock.types'
import { INIT_TIME_VALUES } from '@/utilities/Time/contants'
import boostUiStrings from 'BoostUiStrings'

export const useTimePicker = (props: TimePickerProps, ref: React.Ref<HTMLInputElement>): TimePickerState => {

  const {
      use12Hours, 
      value: cValue, 
      defaultValue, 
      views: cViews = ['hours', 'minutes', 'seconds'], 
      positioning,
      open: cOpen,
      defaultOpen,
      onOpenChange,
      onChange,
      openOnClick = true,
      min,
      max,
      required,
      digitalClock: _digitalClock,
      popupSurface: _popupSurface,
      ...rootProps
  } = props

  const { targetDocument } = useFluent()

  const popupSurfaceId = useId('TimePicker-popupSurface')

  const { targetRef, containerRef: popupRef} = usePopupPositioning(positioning)

  const [section, setSection] = React.useState<TimeView12Hours>(undefined)

  const {values: stateValues, values12Hours, setValues, min: minLimit, max: maxLimit} = useTimeValuesState({
      value: cValue,
      use12Hours,
      defaultValue,
      onChange,
      min,
      max
  })

  const values = use12Hours ? values12Hours : stateValues

  const views = getViews(cViews, use12Hours)

  const inputText = getInputText(views, values)

  const [open, setOpenState] = usePopupVisibility({
      open: cOpen,
      defaultOpen: defaultOpen,
      onOpenChange: onOpenChange,
  })

  const inputRef = useRef<HTMLInputElement>(null)

  const updateValues = (ev: TimePickerEvents, property: string, value: number | string) => {

      const newValues = getTimeValues({
        ...values,
        [property]: value
      }, use12Hours)

      setValues(ev as any, newValues)
  }

  const removeLastKey = () => {
    inputRef.current.dataset.lastKey = ''
  }

  const onKeyDown = (ev: React.KeyboardEvent<HTMLElement>) => {
    
    if (ev.key === Escape) {
      setOpenState(false, ev)
    } else if (ev.key === Enter) {
      setOpenState(true, ev)
    } else if (
      ev.key === Delete || 
      (
        ev.key === Backspace  &&
        inputRef.current?.selectionStart === 0 &&
        inputRef.current?.selectionEnd === inputText.length
      )
    ) {
      ev.preventDefault()
      
      if (!required) {
        setValues(ev as any, INIT_TIME_VALUES)
        removeLastKey()
      }

    } else if (ev.key === ArrowLeft) {
      ev.preventDefault()
      const viewIndex = getViewIndex(inputRef)
      const view = viewIndex === 0 ? views[viewIndex] : views[viewIndex - 1]

      setSection(view)
      removeLastKey()
    } else if (ev.key === ArrowRight) {
      ev.preventDefault()
      const viewIndex = getViewIndex(inputRef)
      const view = viewIndex === views.length - 1  ? views[viewIndex] : views[viewIndex + 1]

      setSection(view)
      removeLastKey()
    } else if (section === 'ampm') {
      ev.preventDefault()

      let value = values[section]

      if (ev.key === 'a' || ev.key === 'p') {
        value = ev.key === 'a' ? 'am' : 'pm'
      } else if (ev.key === ArrowUp || ev.key === ArrowDown) {
        value = value !== 'am' ? 'am' : 'pm'
      }

      updateValues(ev, section, value)
      removeLastKey()
    } else if (ev.key === ArrowDown) {
      ev.preventDefault()

      const value = (values[section] === undefined || values[section] === minLimit[section]) ?
        maxLimit[section] - 1
        : 
        values[section] - 1

      updateValues(ev, section, value)
      removeLastKey()
    } else if (ev.key === ArrowUp) {
      ev.preventDefault()

      const value = (values[section] === undefined || values[section] === maxLimit[section] - 1) ? 
        minLimit[section] || 1
        :  
        values[section] + 1

      updateValues(ev, section, value)
      removeLastKey()
    }

  }

  const onMouseup: InputProps['onMouseUp'] = (ev) => {

    ev.preventDefault()
    const view = views[getViewIndex(inputRef)]
    setSection(view)

  }

  useLayoutEffect(() => {

    const selectionRange = getSelectionRange(views.indexOf(section))

    if (selectionRange) {
      inputRef.current.setSelectionRange(...selectionRange)
    }

  }, [values, section])

  const onBlur = () => {
    setSection(undefined)
    removeLastKey()
  }

  const onInputChange = (ev: React.ChangeEvent<HTMLInputElement>) => {

    const inputValue = ev.target.value

    const viewIndex = views.indexOf(section)
    const sectionText = getValueFromText(inputValue, viewIndex)

    if (section !== 'ampm' && section !== undefined) {
      const sectionValue = sectionText.replace(/\D/g, '')
      const limit = maxLimit[section]

      const lastKey = inputRef.current.dataset.lastKey || ''
      const prevValue = String(Number(values[section]))

      const newNumber = lastKey === '' ? Number(prevValue + sectionValue) : Number(lastKey + sectionValue)

      let newValue: string

      if (
        (
          (sectionValue !== '' && prevValue.length === 1 && sectionValue.length === 1) 
          || 
          (lastKey !== '' && Number(lastKey) !== Number(prevValue))
        )
        &&
        limit >= newNumber && typeof newNumber === 'number'
      ) {
        newValue = newNumber === limit ? '0' : String(newNumber)
        inputRef.current.dataset.lastKey = ''
      } else {
        newValue = sectionValue
        inputRef.current.dataset.lastKey = sectionValue
      }

      updateValues(ev, section, newValue)
    }

  }

  const onDigitalClockChange: DigitalClockProps['onChange'] = (ev, data) => {
      setValues(ev, data.value)
  }

  /** Popup */
  const openPopup = (ev: React.SyntheticEvent | Event) => {
      setOpenState(true, ev)
  }

  const onClickRoot = (ev: React.MouseEvent<HTMLElement>) => {
    openOnClick && openPopup(ev)
  }

  const dissmisPopup = (ev: React.SyntheticEvent | Event) => {
    setOpenState(false, ev)
    setSection(undefined)
  }

  const onIconClick = (ev: React.MouseEvent<Element>) => {
      if (open) {
          dissmisPopup(ev)
      } else {
          openPopup(ev)
      }
  }

  useOnClickOutside({
      element: targetDocument,
      callback: ev => dissmisPopup(ev),
      refs: [targetRef, popupRef],
      disabled: !open,
  })
  
  useOnScrollOutside({
      element: targetDocument,
      callback: ev => dissmisPopup(ev),
      refs: [targetRef, popupRef],
      disabled: !open,
  }) 

  /** Slots */
  const root = slot.always(rootProps, {
      elementType: Input,
      defaultProps: {
        'aria-controls': open ? popupSurfaceId : undefined,
        'aria-haspopup': 'dialog',
        role: 'combobox',
        spellCheck: false
      }
  })

  root.contentAfter = root.contentAfter ?? <TimerRegular fontSize={20} onClick={onIconClick}/> 
  root.onClick = useEventCallback(mergeCallbacks(root.onClick, onClickRoot))

  const inputShorthand = slot.always(props.input, {
      elementType: 'input',
  })
  
  inputShorthand.ref = useMergedRefs(inputRef, ref)
  
  root.input = inputShorthand

  const rootShorthand = slot.always(props.root, {
      elementType: 'span',
      defaultProps: {
        'aria-owns': open ? popupSurfaceId : undefined,
        spellCheck: false
      } 
  })

  rootShorthand.ref = useMergedRefs(rootShorthand.ref, targetRef)

  rootShorthand.onMouseUp = mergeCallbacks(rootShorthand.onMouseUp, onMouseup)
  rootShorthand.onKeyDown = mergeCallbacks(rootShorthand.onKeyDown, onKeyDown)
  rootShorthand.onBlur = mergeCallbacks(rootShorthand.onBlur, onBlur)
  rootShorthand.onChange = mergeCallbacks(rootShorthand.onChange, onInputChange)

  root.root = rootShorthand

  const popupSurface = open ? 
    slot.optional(props.popupSurface, 
      {
        elementType: 'div',
        defaultProps: {
          'aria-label': boostUiStrings.TimePicker.popup,
          'aria-modal': true,
          id: popupSurfaceId,
          role: 'dialog',
          ref: popupRef
        },
        renderByDefault: true,
      }
    )
    : 
    undefined

  const digitalClockSlot = slot.always(props.digitalClock, {
      elementType: DigitalClock,
      defaultProps: {
        value: stateValues,
        views: cViews,
        use12Hours: use12Hours,
        min: min,
        max: max,
        showClearButton: !required
      }
  })

  digitalClockSlot.onChange = mergeCallbacks(digitalClockSlot.onChange, onDigitalClockChange)

  const state: TimePickerState = {
      use12Hours,
      disabled: props.disabled,
      root,
      digitalClock: digitalClockSlot,
      popupSurface,
      components: { root: Input, digitalClock: DigitalClock, popupSurface: 'div'}
  }

  state.root.value = inputText
  
  return state
}