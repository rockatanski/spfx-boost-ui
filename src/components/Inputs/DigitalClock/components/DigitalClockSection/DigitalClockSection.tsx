import React from 'react'

import {  ForwardRefComponent, Option, Caption1} from '@fluentui/react-components'

import { DigitalClockSectionProps } from './DigitalClockSection.types'

import { useDigitalClockContext } from '../../context/DigitalClockContext'
import { TIME_TYPE } from '../../utils/contants'
import { useDigitalClockSectionStyles } from './useDigitalClockSectionStyles.styles'
import { LoopScroll } from '../../../../Surfaces/LoopScroll/components/LoopScroll/LoopScroll'

export const DigitalClockSection: ForwardRefComponent<DigitalClockSectionProps> = React.forwardRef((props: DigitalClockSectionProps, ref: React.Ref<HTMLDivElement>) => {
    const {setTimeValues, strings, min: minContext, max: maxContext, values, use12Hours} = useDigitalClockContext()
    const classes = useDigitalClockSectionStyles()

    const {options, type, showLabel} = props

    const selected = String(values[type])
    const min = minContext[type]
    const max = maxContext[type]

    const getClassName = (key: string, disabled: boolean) => {
            return (
                key === selected ? 
                    classes.selected
                    : 
                    disabled ? classes.disabled : classes.options
            )
    }

    return (
        <div ref={ref} className={classes.section}> 
            {
                type === TIME_TYPE.ampm ? 
                    options?.map((option, index) => {
                    const disabled = (option.key === 'am' && minContext?.hours && minContext?.hours > 12) || (option.key === 'pm' && maxContext?.hours && maxContext?.hours < 12)
         
                    return (
                        <Option 
                        key={option.key}
                        style={{width: '2.2em'}} 
                        checkIcon={null}
                        disabled={disabled}
                        className={getClassName(option.key, disabled)} 
                        onClick={(ev) => setTimeValues(ev as any, 'ampm', option)}
                        >
                            {option.text}
                        </Option>
                    )})
                :
                <>
                    {showLabel && type !== TIME_TYPE.selectTime && type !== TIME_TYPE.ampm && 
                        <Caption1 className={classes.caption1}>{strings[type]}</Caption1>
                    }
                    <LoopScroll 
                        scrollIndex={options.findIndex(item => selected === item.key)} 
                        onClickItem={(ev, index) => setTimeValues(ev as any, type, options[index])}
                    >
                        {options?.map((option, index) => {
                            const numKey = (type === 'hours' && use12Hours && values.ampm === 'pm') ? 
                                Number(option.key) + 12 
                                : 
                                Number(option.key)

                            const disabled = numKey < min || numKey > max

                            return (
                                <Option 
                                    key={option.key} 
                                    data-scroll-id={index}
                                    data-scroll-disabled={!!disabled}
                                    value={option.key} 
                                    checkIcon={null} 
                                    disabled={disabled} 
                                    className={getClassName(option.key, disabled)}
                                >
                                    {option.text}
                                </Option>
                            )
                        })}
                    </LoopScroll>
                </>
            }
        </div>
    )
})