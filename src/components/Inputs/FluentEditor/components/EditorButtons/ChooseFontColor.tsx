import React from 'react'

import {
  Popover,
  PopoverTrigger,
  Button,
  PopoverSurface,
  Tooltip,
  mergeClasses,
} from '@fluentui/react-components'

import { TextColorAccentFilled, TextColorRegular } from '@fluentui/react-icons'
import { SwatchPicker, renderSwatchPickerGrid } from '@fluentui/react-components'

import { setTextColor } from 'roosterjs-content-model-api'

import { useIconStyles } from './useIconStyles'
import { IconButtonProps } from './IconButtons.types'
import { colorPalette } from '../../utils/colorPalette'
import boostUiStrings from 'BoostUiStrings'

export type ChooseFontColorProps = IconButtonProps & {
  fontColor: string;
}

export const ChooseFontColor: React.FC<ChooseFontColorProps> = (props) => {
  const { editor, handleChange, fontColor, size, tooltipShowDelay } = props;

  const styles = useIconStyles();

  return (
    <Popover trapFocus closeOnScroll>
      <PopoverTrigger disableButtonEnhancement>
        <Tooltip content={boostUiStrings.FluentEditor.textColor} relationship="label" showDelay={tooltipShowDelay}>
          <Button
            appearance="subtle"
            aria-label={boostUiStrings.FluentEditor.textColor}
            icon={
              <div style={{position: 'relative'}}>
                <TextColorRegular 
                  className={styles.icon}
                />
                <TextColorAccentFilled 
                  className={mergeClasses(styles.icon, styles.accentIcon)} 
                  primaryFill={fontColor}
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
          selectedValue={fontColor}
          onSelectionChange={(_, data) => {
            setTextColor(editor, data.selectedValue)
            handleChange?.()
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
};
