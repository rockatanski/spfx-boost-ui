/** @jsxRuntime automatic */
/** @jsxImportSource @fluentui/react-jsx-runtime */

import * as React from 'react'

import { AlphaSlider, Button, ColorArea, ColorPicker, ColorSlider, ForwardRefComponent, mergeClasses, Tab, TabList } from '@fluentui/react-components'
import { assertSlots } from '@fluentui/react-utilities'
import { TinyColor } from '@ctrl/tinycolor'
import { DeleteRegular } from '@fluentui/react-icons'

import { GradientSlider } from '@/components/Inputs/GradientSlider'
import { ColorPreview } from '@/components/Inputs/ColorPreview'
import { EyeDropper } from '@/components/Utilities/EyeDropper'
import { AnglePicker } from '@/components/Inputs/AnglePicker'
import { ThemeColorPicker } from '@/components/Inputs/ThemeColorPicker'

import { SmartColorPickerProps, SmartColorPickerSlots } from './SmartColorPicker.types'
import { useSmartColorPicker } from './useSmartColorPicker'
import { useSmartColorPickerInnerStyles, useSmartColorPickerStyles } from './useSmartColorPickerStyles.styles'
import boostUiStrings from 'BoostUiStrings'

/** Color picker for solid colors and linear gradients (color stops, angle), with theme colors, hex input, eye dropper and copy/paste */
export const SmartColorPicker: ForwardRefComponent<SmartColorPickerProps> = React.forwardRef((props, ref) => {
    const state = useSmartColorPicker(props, ref)
    useSmartColorPickerStyles(state)
    const classes = useSmartColorPickerInnerStyles()

    assertSlots<SmartColorPickerSlots>(state)

    const { value, currentColor, type: forceType } = state
    const hex = currentColor.a < 1 ? new TinyColor(currentColor).toHex8String() : new TinyColor(currentColor).toHexString()

    return (
        <state.root>
            <div className={classes.header}>
                <TabList size="small" selectedValue={value.type} onTabSelect={(ev, data) => state.setValue({ type: data.value as 'solid' | 'gradient' }, ev)}>
                    {forceType !== 'gradient' && <Tab value="solid">{boostUiStrings.SmartColorPicker.solid}</Tab>}
                    {forceType !== 'solid' && <Tab value="gradient">{boostUiStrings.SmartColorPicker.gradient}</Tab>}
                </TabList>
                {state.showCopyPaste && (
                    <div className={classes.copyPaste}>
                        <Button appearance="transparent" size="small" className={classes.copyPasteButton} onClick={state.paste} disabled={!state.pasteAvailable}>{boostUiStrings.SmartColorPicker.paste}</Button>
                        <Button appearance="transparent" size="small" className={classes.copyPasteButton} onClick={state.copy}>{boostUiStrings.SmartColorPicker.copy}</Button>
                    </div>
                )}
            </div>
            <div className={classes.content}>
                <ColorPicker
                    color={currentColor}
                    onColorChange={(ev, data) => state.onColorChange(ev, data.color)}
                    className={mergeClasses(classes.colorPicker, !!state.currentTokenName && classes.colorPickerThumbsHidden)}
                >
                    <ColorArea className={classes.colorArea} inputX={{ 'aria-label': boostUiStrings.SmartColorPicker.saturation }} inputY={{ 'aria-label': boostUiStrings.SmartColorPicker.brightness }} thumb={{ className: classes.colorAreaThumb }} />
                    <ColorSlider
                        aria-label={boostUiStrings.SmartColorPicker.hue}
                        vertical
                        aria-valuetext={`${new TinyColor(currentColor).toRgbString()}, ${new TinyColor(new TinyColor(currentColor).toRgbString()).toName()}`}
                        className={classes.slider}
                    />
                    <AlphaSlider aria-label={boostUiStrings.SmartColorPicker.alpha} vertical aria-valuetext={`${Math.round(currentColor.a * 100)}%`} rail={{ className: classes.alphaSliderRail_fix }} className={classes.slider} />
                </ColorPicker>
                <div className={classes.previewRow}>
                    <div className={classes.previewValue}>
                        <ColorPreview value={hex} title={state.currentTokenTitle} onChange={(ev, data) => state.onHexChange(ev, data.value)} />
                        {state.canRemoveStop && (
                            <Button icon={<DeleteRegular />} onClick={state.removeStop} title={boostUiStrings.SmartColorPicker.removeStop} aria-label={boostUiStrings.SmartColorPicker.removeStop} appearance="transparent" size="small" />
                        )}
                    </div>
                    <EyeDropper onChange={(ev, data) => state.onHexChange(ev, data.value)} title={boostUiStrings.SmartColorPicker.eyedropper} appearance="transparent" size="small" className={classes.eyeDropper} />
                </div>
                {value.type === 'gradient' && (
                    <>
                        <GradientSlider activeIndex={value.gradient.activeIndex} value={state.currentGradient} onChange={state.onGradientChange} />
                        <AnglePicker size={40} showThumbLine={false} showTicks={false} showLabels={false} value={value.gradient.angle ?? 0} onChange={state.onAngleChange} className={classes.anglePicker} />
                    </>
                )}
            </div>
            {state.showThemeColorPicker && (
                <div className={classes.footer}>
                    <div>{boostUiStrings.SmartColorPicker.presets}</div>
                    <ThemeColorPicker value={state.currentTokenName ?? ''} onChange={state.onTokenChange} className={classes.themeColorPicker} />
                </div>
            )}
        </state.root>
    )
})

SmartColorPicker.displayName = 'SmartColorPicker'
