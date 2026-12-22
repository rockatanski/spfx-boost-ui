import React from 'react';
import { slot, useMergedRefs } from '@fluentui/react-utilities';

import { TinyColor } from "@ctrl/tinycolor";

import { gradientSliderInputCSSVars } from './useGradientSliderInputStyles.styles';
import { GradientSliderInputProps, GradientSliderInputState } from './GradientSliderInput.types';

export const useGradientSliderInput = (props: GradientSliderInputProps, ref: React.Ref<HTMLDivElement>): GradientSliderInputState => {

    const {
        color, 
        stop, 
        isSelected,
        vertical,
        input, 
        canSelect,
        ...restProps
    } = props

    const inputRef = React.useRef<HTMLInputElement>(null);

    const state: GradientSliderInputState = {
        canSelect,
        vertical,
        components: {
            root: 'div',
            input: 'input'
        },
        root: slot.always(restProps, {
            elementType: 'div'
        }),
        input: slot.always(input, {
            defaultProps: {
                step: 1,
                min: 0,
                max: 100,
                type: 'range'
            },
            elementType: 'input',
        })
    }
    
    state.root.ref = ref
  
    state.root['data-selected'] = isSelected ? 'true' : 'false'
    state.root.tabIndex = canSelect ? 0 : -1;
    
    state.root.style = {
        [gradientSliderInputCSSVars.sliderProgressVar]: `${stop}%`,
        [gradientSliderInputCSSVars.thumbColorVar]: new TinyColor({ h: color.h, s: color.s, v: color.v, a: color.a }).toHex8String(),
        ...state.root.style,
    }

    state.input.ref = useMergedRefs(state.input.ref, inputRef)

    return state;
};