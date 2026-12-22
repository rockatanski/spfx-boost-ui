import React, {useState, useEffect} from 'react'

import { ArrowDown, Enter, Escape } from '@fluentui/keyboard-keys'

import { 
  Button, 
  Input, 
  InputProps, 
  useModalAttributes, 
  useFluent, 
  useFieldContext_unstable as useFieldContext,
  mergeCallbacks,
  useEventCallback,
  useId,
  useMergedRefs,
  slot
} from '@fluentui/react-components'

import {
  useOnClickOutside,
  useOnScrollOutside,
  useControllableState,
  SlotComponentType,
  Slot
} from '@fluentui/react-utilities'

import { DatePickerValidationResultData, defaultDatePickerStrings } from '@fluentui/react-datepicker-compat'

import { 
  addMonths, 
  compareDates, 
  DayOfWeek, 
  FirstWeekOfYear, 
  Calendar, 
  CalendarProps, 
  ICalendar,
  CalendarStrings,
  CalendarDayGridStyles
} from '@fluentui/react-calendar-compat'

import { CalendarMonthRegular, CalendarMonthFilled, bundleIcon, DismissRegular } from '@fluentui/react-icons'

import { DateRangeValue, DateRangePickerProps, DateRangePickerState } from './DateRangePicker.types'

import { selectedDaysClassNames } from './useDateRangePickerStyles.styles'

import { usePopupPositioning } from '../../../DateTimePicker/utils/usePopupPositioning'

import { usePopupVisibility } from '../../../DateTimePicker/utils/usePopupVisibility'

import boostUiStrings from 'BoostUiStrings'

const CalendarMonthIcon = bundleIcon(CalendarMonthFilled, CalendarMonthRegular)

function useFocusLogic() {
  const inputRef = React.useRef<HTMLInputElement>(null)
  const preventFocusOpeningPicker = React.useRef(false)

  const focus = React.useCallback(() => {
    inputRef.current?.focus?.()
  }, [])

  const preventNextFocusOpeningPicker = React.useCallback(() => {
    preventFocusOpeningPicker.current = true
  }, [])

  return {
    focus, 
    rootRef: inputRef, 
    preventFocusOpeningPicker, 
    preventNextFocusOpeningPicker
   } 
}

const startOfDay = (date: Date) => new Date(date.getFullYear(), date.getMonth(), date.getDate())

const addDays = (date: Date, days: number) => new Date(date.getFullYear(), date.getMonth(), date.getDate() + days)

const isMidnight = (date: Date) =>
  date.getHours() === 0 && date.getMinutes() === 0 && date.getSeconds() === 0 && date.getMilliseconds() === 0

/**
 * Last selected day: the end date is exclusive (00:00 of the next day), 24.02. 00:00 - 25.02. 00:00 = 24.02.
 * (an end date with time or equal to the start date is the last day itself)
 */
export const getDateRangeLastDay = (startDate?: Date | null, endDate?: Date | null): Date | null | undefined =>
  startDate && endDate && endDate > startDate && isMidnight(endDate) ?
    addDays(endDate, -1)
    :
    endDate

const useSelectedDates = ({ formatDates, onChange, value, defaultValue }: DateRangePickerProps) => {

  const [selectedDates, setSelectedDatesState] = useControllableState<DateRangeValue>({
    initialState: {
      startDate: null,
      endDate: null,
    },
    state: value,
    defaultState: defaultValue
  })

  const [selectMode, setSelectMode] = useState<'start' | 'end'>('start')
 
  // the input shows the last selected day (the end date is exclusive)
  const [formattedDates, setFormattedDates] = useState(() => (selectedDates && formatDates ? formatDates(selectedDates.startDate, getDateRangeLastDay(selectedDates.startDate, selectedDates.endDate)) : ''))

  useEffect(() => {
    setFormattedDates((selectedDates?.startDate || selectedDates?.endDate) && formatDates ? formatDates(selectedDates.startDate, getDateRangeLastDay(selectedDates.startDate, selectedDates.endDate)) : '')
  }, [formatDates, selectedDates.startDate, selectedDates.endDate])

  /**
   * Selected days -> start 00:00 of the first day, end 00:00 of the day after the last day
   * (one day 24.02.2026: 24.02.2026 00:00 - 25.02.2026 00:00)
   */
  const setSelectedDates = (newDate: Date | null | undefined) => {

    let newDates: DateRangeValue
    const type = selectMode

    if (!newDate) return

    const day = startOfDay(newDate)

    if (selectMode === 'start') {
      newDates = {startDate: day, endDate: addDays(day, 1)}
    } else {
      const firstDay = selectedDates.startDate ? startOfDay(selectedDates.startDate) : day

      if (day >= firstDay) {
        newDates = {startDate: firstDay, endDate: addDays(day, 1)}
      } else {
        newDates = {startDate: day, endDate: addDays(firstDay, 1)}
      }
    }

    onChange?.(null, { value: newDates, type })
    setSelectedDatesState(newDates)
    setSelectMode(prev => prev === 'start' ? 'end' : 'start')
    // setFormattedDates(newDates && formatDates ? formatDates(newDates.startDate, newDates.endDate) : '')

  }

  const clearDates = (ev: React.SyntheticEvent | Event | null = null) => {
    onChange?.(ev, { value: { startDate: null, endDate: null }, type: 'clear' })
    setSelectedDatesState({ startDate: null, endDate: null })
    // setFormattedDates('')
    setSelectMode('start')
  }

  const resetSelectMode = () => {
    setSelectMode('start')
  }

  return {selectedDates, formattedDates, setSelectedDates, selectMode, resetSelectMode, clearDates} as const
}

const defaultFormatDates = (startDate?: Date, endDate?: Date) => {
 
  if (startDate && endDate) {
    if (compareDates(startDate, endDate)) {
      return `${startDate.toDateString()}`
    }

    return `${startDate.toDateString()} - ${endDate.toDateString()}`
  }

  return ''

}

const defaultParseDateFromString = (dateStr: string) => {
  const date = Date.parse(dateStr)
  return date ? new Date(date) : null
}

/**
 * Create the state required to render DateRangePicker.
 *
 * The returned state can be modified with hooks such as useDateRangePickerPickerStyles.
 *
 * @param props - props from this instance of DatePicker
 * @param ref - reference to root Input slot
 */
export const useDateRangePicker = (props: DateRangePickerProps, ref: React.Ref<HTMLInputElement>): DateRangePickerState => {
  const {
    allFocusable = false,
    borderless = false,
    dateTimeFormatter,
    defaultOpen = false,
    disableAutoFocus = true,
    firstDayOfWeek = DayOfWeek.Sunday,
    firstWeekOfYear = FirstWeekOfYear.FirstDay,
    formatDates = defaultFormatDates,
    highlightCurrentMonth = false,
    highlightSelectedMonth = false,
    initialPickerDate = new Date(),
    inlinePopup = false,
    isMonthPickerVisible = true,
    maxDate,
    minDate,
    mountNode,
    onOpenChange,
    onChange: onChangeProp,
    openOnClick = true,
    closeOnSelect = true,
    onValidationResult,
    parseDateFromString = defaultParseDateFromString,
    showCloseButton = false,
    showGoToToday = true,
    showMonthPickerAsOverlay = false,
    showWeekNumbers = false,
    strings = {...defaultDatePickerStrings, ...boostUiStrings.Calendar},
    today = new Date(),
    underlined = false,
    value,
    defaultValue,
    showOnlyLeftCalendar,
    hidden,
    mode = 'input',
    ...restOfProps
  } = props
 
  const calendarLeft = React.useRef<ICalendar>(null)
  const calendarRight = React.useRef<ICalendar>(null)

  const {focus, rootRef, preventNextFocusOpeningPicker} = useFocusLogic()

  const {betweenDay, boundaryDay} = selectedDaysClassNames
 
  const {
    selectedDates, 
    formattedDates, 
    setSelectedDates, 
    selectMode,
    clearDates
  } = useSelectedDates({
    formatDates,
    onChange: onChangeProp,
    value,
    defaultValue
  })

  const hasSelectedDates = !!(selectedDates?.startDate && selectedDates?.endDate)
  
  const [navigatedDate, setNavigatedDate] = useState(selectedDates?.startDate || today)

  const [open, setOpenState] = usePopupVisibility({
    open: props.open,
    defaultOpen: props.defaultOpen,
    onOpenChange: props.onOpenChange,
  })

  const fieldContext = useFieldContext()
  const required = fieldContext?.required ?? props.required
  const popupSurfaceId = useId('datePicker-popupSurface')

  const customDayCellRef = (element: HTMLElement, date: Date, classNames: CalendarDayGridStyles) => {
    if (selectedDates) {
      // highlight up to the last selected day (end date is exclusive)
      const lastDay = getDateRangeLastDay(selectedDates.startDate, selectedDates.endDate)

      if (compareDates(date, selectedDates.startDate) || compareDates(date, lastDay)) {
          element?.classList.add(boundaryDay)
          element?.classList.remove(betweenDay)
      } else if (date > selectedDates.startDate && date < lastDay) {
          element?.classList.add(betweenDay)
          element?.classList.remove(boundaryDay)
      } else {
          element?.classList.remove(betweenDay)
          element?.classList.remove(boundaryDay)
      }
    }
    
  }

  const validateTextInput = React.useCallback(
    (date: Date | null = null): void => {
      let error: DatePickerValidationResultData['error']

      if (required && !formattedDates) {
        error = 'required-input'
      }

      onValidationResult?.({ error })
    },
    [
      formatDates,
      formattedDates,
      maxDate,
      minDate,
      onChangeProp,
      onValidationResult,
      parseDateFromString,
      required,
      selectedDates,
      setSelectedDates
    ]
  )

  const setOpen = React.useCallback(
    (newState: boolean) => {
      setOpenState(newState)
      
      if (!open && !props.disabled) {
        focus()
      }
    },
    [focus, props.disabled, setOpenState]
  )

  const dismissDatePickerPopup = React.useCallback(
    (newlySelectedDate?: Date | null): void => {
      if (open || mode === 'calendar') {

        if (mode !== 'calendar') {
          if ((selectMode === 'end' && closeOnSelect) || !newlySelectedDate) {
            setOpen(false)
            setNavigatedDate(selectedDates?.startDate || today)
          }
        }

        if (newlySelectedDate) {
          setSelectedDates(newlySelectedDate)
        }
      }
    },
    [mode, selectMode, selectedDates, open, setOpen, setSelectedDates, validateTextInput]
  )

  const showDatePickerPopup = React.useCallback((): void => {
    if (!open) {
      preventNextFocusOpeningPicker()
      setOpen(true)
    }
  }, [open, preventNextFocusOpeningPicker, setOpen])

  /**
   * Callback for closing the calendar callout
   */
  const calendarDismissed = React.useCallback(
    (newlySelectedDate?: Date): void => {
   
      preventNextFocusOpeningPicker()
      dismissDatePickerPopup(newlySelectedDate)
      
    },
    [dismissDatePickerPopup, preventNextFocusOpeningPicker]
  )

  const onInputBlur: React.FocusEventHandler<HTMLInputElement> = React.useCallback((): void => {
    validateTextInput()
  }, [validateTextInput])

  const onInputKeyDown = React.useCallback(
    (ev: React.KeyboardEvent<HTMLElement>): void => {
      switch (ev.key) {
        case Enter:
          ev.preventDefault()
          ev.stopPropagation()
          if (!open) {
            validateTextInput()
            showDatePickerPopup()
          } 
          break

        case Escape:
          ev.stopPropagation()
          ev.preventDefault()
          if (open) {
            calendarDismissed()
          }
          break

        case ArrowDown:
          ev.preventDefault()
          if (ev.altKey && !open) {
            showDatePickerPopup()
          }
          break

        default:
          break
      }
    },
    [calendarDismissed, dismissDatePickerPopup, open, showDatePickerPopup, validateTextInput],
  )

  const onInputClick: React.MouseEventHandler<HTMLInputElement> = React.useCallback((): void => {
    // default openOnClick to !props.disableAutoFocus for legacy support of disableAutoFocus behavior
    if ((props.openOnClick || !props.disableAutoFocus) && !open && !props.disabled) {
      showDatePickerPopup()
      return
    }
  }, [
    dismissDatePickerPopup,
    open,
    props.disabled,
    props.disableAutoFocus,
    props.openOnClick,
    showDatePickerPopup,
  ])

  const onIconClick = (ev: React.MouseEvent<HTMLElement>): void => {
    ev.stopPropagation()
    if (!open && !props.disabled) {
      showDatePickerPopup()
    }
  }

  const inputAppearance: InputProps['appearance'] = underlined
    ? 'underline'
      : 
      borderless ? 'filled-lighter': 'outline'

  const { targetRef, containerRef: popupRef} = usePopupPositioning(props.positioning)

  const root = slot.always(restOfProps, {
    elementType: Input,
    defaultProps: {
      appearance: inputAppearance,
      'aria-controls': open ? popupSurfaceId : "",
      'aria-expanded': open,
      'aria-haspopup': 'dialog',
      contentAfter: 
        <div className={'fui-DatePicker__contentAfter'}>
          {!required &&
              <Button
                  style={{visibility: hasSelectedDates ? 'visible' : 'hidden'}}
                  disabled={props.disabled}
                  className={'fui-DatePicker__clearButton'}
                  icon={<DismissRegular fontSize={20} />}
                  appearance='transparent'
                  size='small'
                  onClick={(ev) => clearDates(ev)}
              />
          }
        <CalendarMonthIcon fontSize={20} onClick={onIconClick as unknown as React.MouseEventHandler<SVGElement>} />
        </div>,
      readOnly: true,
      role: 'combobox',
    }
  })

  const inputRoot = slot.always(props.root, {
    elementType: 'span',
    defaultProps: {
      'aria-owns': open ? popupSurfaceId : "",
      ref: targetRef,
    }
  })

  inputRoot.ref = useMergedRefs(inputRoot.ref, targetRef)
  root.root = inputRoot

  const inputShorthand = slot.always(props.input, {
    elementType: 'input',
  })

  inputShorthand.ref = useMergedRefs(inputShorthand.ref, ref, rootRef)
  root.input = inputShorthand
  
  root.onBlur = useEventCallback(mergeCallbacks(root.onBlur, onInputBlur))
  root.onKeyDown = useEventCallback(mergeCallbacks(root.onKeyDown, onInputKeyDown))

  root.onClick = useEventCallback(mergeCallbacks(root.onClick, onInputClick))

  const { modalAttributes } = useModalAttributes({ trapFocus: true, alwaysFocusable: true, legacyTrapFocus: false })

  const popupSurface: SlotComponentType<Slot<'div'>> = open ? 
    slot.optional(props.popupSurface, {
        elementType: 'div',
        defaultProps: {
          'aria-label': boostUiStrings.DateRangePicker.calendar,
          'aria-modal': true,
          id: popupSurfaceId,
          role: 'dialog',
          ref: popupRef,
          ...modalAttributes,
        },
        renderByDefault: true,
      })
    : 
    undefined

  const { targetDocument } = useFluent()

  useOnClickOutside({
    element: targetDocument,
    callback: ev => dismissDatePickerPopup(),
    refs: [targetRef, popupRef],
    disabled: !open,
  })

  useOnScrollOutside({
    element: targetDocument,
    callback: ev => dismissDatePickerPopup(),
    refs: [targetRef, popupRef],
    disabled: !open,
  }) // When the popup is opened, focus should go to the calendar.

  // In v8 this was done by focusing after the callout was positioned, but in v9 this can be simulated by using a
  // useEffect hook.
  React.useEffect(() => {
    if (open && !props.disabled && calendarLeft.current) {
      calendarLeft.current.focus()
    }
  }, [disableAutoFocus, open, props.disabled])

  const calendarWrapper = slot.always(props.calendarWrapper, {
    elementType: 'div',
    defaultProps: {}
  })

  const calendarLeftSlot = slot.always(props.calendarLeft, {
    elementType: Calendar,
    defaultProps: {
      allFocusable,
      componentRef: calendarLeft,
      dateTimeFormatter,
      firstDayOfWeek,
      firstWeekOfYear,
      highlightCurrentMonth,
      highlightSelectedMonth,
      isMonthPickerVisible: false,
      maxDate,
      minDate,
      showCloseButton: false,
      showGoToToday: false,
      showMonthPickerAsOverlay,
      showWeekNumbers,
      strings: strings as unknown as CalendarStrings,
      today,
      value: selectedDates?.startDate || today,
      calendarDayProps: {
        navigatedDate,
        animationDirection: 0
      }
    }
  })

  calendarLeftSlot.calendarDayProps.onNavigateDate = mergeCallbacks(calendarLeftSlot.calendarDayProps.onNavigateDate, (date: Date) => setNavigatedDate(date))
  calendarLeftSlot.calendarDayProps.customDayCellRef = mergeCallbacks(customDayCellRef, calendarLeftSlot.calendarDayProps.customDayCellRef)

  calendarLeftSlot.onDismiss = useEventCallback(mergeCallbacks(calendarLeftSlot.onDismiss, calendarDismissed))
  calendarLeftSlot.onSelectDate = useEventCallback(mergeCallbacks(calendarLeftSlot.onSelectDate, calendarDismissed))

  const calendarRightSlot = slot.always(props.calendarRight, {
      elementType: Calendar,
      defaultProps: {
        allFocusable,
        componentRef: calendarRight,
        dateTimeFormatter,
        firstDayOfWeek,
        firstWeekOfYear,
        highlightCurrentMonth,
        highlightSelectedMonth,
        isMonthPickerVisible: false,
        maxDate,
        minDate,
        showCloseButton,
        showGoToToday: false,
        showMonthPickerAsOverlay,
        showWeekNumbers,
        strings: strings as unknown as CalendarStrings,
        today,
        value: selectedDates?.startDate || today,
        calendarDayProps: {
          navigatedDate: addMonths(navigatedDate, 1),
          animationDirection: 0
        }
      }
    })


  calendarRightSlot.calendarDayProps.customDayCellRef = mergeCallbacks(customDayCellRef, calendarRightSlot.calendarDayProps.customDayCellRef)

  calendarRightSlot.onDismiss = useEventCallback(mergeCallbacks(calendarRightSlot.onDismiss, calendarDismissed))
  calendarRightSlot.onSelectDate = useEventCallback(mergeCallbacks(calendarRightSlot.onSelectDate, calendarDismissed))

  const goToTodayDisabled = showGoToToday && today ?
    navigatedDate.getFullYear() === today.getFullYear() && navigatedDate.getMonth() === today.getMonth()
    :
    false


  const goToToday = slot.optional(props.goToToday, {
    elementType: Button,
    defaultProps: {
      children: strings.goToToday,
      'aria-label': strings.goToToday,
      size: 'small',
      disabled: goToTodayDisabled,
      appearance: 'transparent',
      onClick: () => setNavigatedDate(today)
    },
    renderByDefault: true,
  })

  const stateReturn: DateRangePickerState = {
    root,
    mode,
    calendarWrapper,
    popupSurface,
    calendarLeft: calendarLeftSlot,
    calendarRight: calendarRightSlot,
    components: { root: Input, calendarLeft: Calendar as React.FC<Partial<CalendarProps>>, calendarRight: Calendar as React.FC<Partial<CalendarProps>>, popupSurface: 'div', calendarWrapper: 'div', goToToday: Button},
    disabled: !!props.disabled,
    inlinePopup,
    mountNode,
    goToToday,
    showGoToToday,
    showOnlyLeftCalendar
  }

  stateReturn.root.value = formattedDates

  return stateReturn
}