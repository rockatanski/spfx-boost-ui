import { ColorSliderProps } from '@fluentui/react-components'
import type { ComponentProps, ComponentState, Slot } from '@fluentui/react-utilities'
import { HsvColor } from '@/utilities/common/types/HsvColor';

export type GradientSliderSlots =  {
    root: NonNullable<Slot<'div'>>;
    rail: NonNullable<Slot<'div'>>; 
    pointer: NonNullable<Slot<'div'>>;
};

export type ColorStop = {
    color: HsvColor;
    stop: number;
    data?: any;
}

export type InternalColorStop = ColorStop & {
    id: string;
}
/**
 * GradientSlider Props
 */
export type GradientSliderProps = Omit<ComponentProps<Partial<GradientSliderSlots>>, 'onChange'> & 
  Omit<Pick<ColorSliderProps, 'vertical' | 'shape'>, 'onChange' | 'value'> & 
  {
    defaultValue?: ColorStop[];
    value?: ColorStop[];
    onChange?: (
      ev: React.MouseEvent<HTMLDivElement> | React.PointerEvent<HTMLDivElement> | React.KeyboardEvent<HTMLDivElement> | React.MouseEvent, 
      data: {
        value: ColorStop[];
        activeIndex: number | null;
      }
    ) => void;
    /**
     * The `transparency` property determines how the alpha channel is interpreted.
     * - When `false`, the alpha channel represents the opacity of the color.
     * - When `true`, the alpha channel represents the transparency of the color.
     * For example, a 30% transparent color has 70% opacity.
     *
     * @defaultvalue false
     */
    transparency?: boolean;
    activeIndex?: number | null;
    defaultActiveIndex?: number | null;
};

/**
 * State used in rendering GradientSlider
 */
export type GradientSliderState = ComponentState<GradientSliderSlots> &
  GradientSliderProps & {
    thumbs: JSX.Element[];
  }
//   &
//   ColorSliderState;