import React from 'react';

import { setBackgroundColor } from 'roosterjs-content-model-api';

import { Popover, PopoverTrigger, Button, PopoverSurface, Tooltip, mergeClasses } from '@fluentui/react-components';
import {  ColorFillAccentRegular, ColorFillRegular } from '@fluentui/react-icons';

import { useIconStyles } from './useIconStyles';

import { SwatchPicker, renderSwatchPickerGrid } from '@fluentui/react-components';
import { IconButtonProps } from './IconButtons.types';
import { colorPalette } from '../../utils/colorPalette';
import boostUiStrings from 'BoostUiStrings'

export type ChooseHighlightColorProps = IconButtonProps & {
    backgroundColor: string;
}

export const ChooseHighlightColor: React.FC<ChooseHighlightColorProps> = (props) => {
    const { editor, handleChange, backgroundColor, size, tooltipShowDelay } = props
    
    const styles = useIconStyles()

    return (
        <Popover trapFocus closeOnScroll>
            <PopoverTrigger disableButtonEnhancement>
                <Tooltip content={boostUiStrings.FluentEditor.highlightColor} relationship='label' showDelay={tooltipShowDelay}>
                    <Button
                        appearance="subtle"
                        aria-label={boostUiStrings.FluentEditor.highlightColor}
                        icon={
                            <div style={{position: 'relative'}}>
                                <ColorFillRegular 
                                    className={styles.icon} 
                                />
                                <ColorFillAccentRegular 
                                    className={mergeClasses(styles.icon, styles.accentIcon)} 
                                    primaryFill={backgroundColor} 
                                />
                            </div>
                        }
                        size={size}
                    />
                </Tooltip>
            </PopoverTrigger>

            <PopoverSurface 
                onClick={(ev) => {
                    ev.stopPropagation()
                    ev.preventDefault()
                }}
            >
                <SwatchPicker
                    layout="grid"
                    shape="circular"
                    aria-label={boostUiStrings.FluentEditor.selectColor}
                    selectedValue={backgroundColor}
                    onSelectionChange={(_, data) => {
                        setBackgroundColor(editor, data.selectedValue);
                        handleChange?.();
                    }}
                    size={"small"}
                >
                    {renderSwatchPickerGrid({
                        items: colorPalette,
                        columnCount: 8, 
                    })}
                </SwatchPicker>
            </PopoverSurface>
        </Popover>
    );
}