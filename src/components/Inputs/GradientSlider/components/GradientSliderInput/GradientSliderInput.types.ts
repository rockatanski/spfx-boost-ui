import { ColorSliderProps } from '@fluentui/react-components'
import type { ComponentProps, ComponentState, Slot } from '@fluentui/react-utilities'

import { GradientSliderProps } from '../GradientSlider/GradientSlider.types'
import { HsvColor } from '@/utilities/common/types/HsvColor';

export type GradientSliderInputSlots =  {
  root: NonNullable<Slot<'div'>>;
  input: NonNullable<Slot<'input'>>;
  // thumb: NonNullable<Slot<'div'>>;
};

/**
 * GradientSlider Props
 */
export type GradientSliderInputProps = Omit<ComponentProps<Partial<GradientSliderInputSlots>>, 'color'> & 
  Partial<Pick<GradientSliderProps, 'vertical'>> & 
  {
      color: HsvColor;
      stop: number;
      onChange?: ColorSliderProps['onChange'];
      isSelected?: boolean;
      canSelect?: boolean;
  };

/**
 * State used in rendering AlphaSlider
 */
export type GradientSliderInputState = ComponentState<GradientSliderInputSlots> &
  Pick<GradientSliderInputProps, 'vertical' | 'canSelect'>