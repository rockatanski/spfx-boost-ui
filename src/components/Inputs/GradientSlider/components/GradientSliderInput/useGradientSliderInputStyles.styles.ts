'use client';

import { makeStyles, mergeClasses } from '@griffel/react';
import { tokens } from '@fluentui/react-theme';
import type { SlotClassNames } from '@fluentui/react-utilities';

import { GradientSliderInputSlots, GradientSliderInputState } from './GradientSliderInput.types';
import { gradientSliderCSSVars } from '../GradientSlider/useGradientSliderStyles.styles';

export const gradientSliderInputClassNames: SlotClassNames<GradientSliderInputSlots> = {
  root: 'fui-GradientSliderInput__root',
  // thumb: 'fui-GradientSliderInput__thumb',
  input: 'fui-GradientSliderInput__input',
};

export const gradientSliderInputCSSVars = {
  sliderDirectionVar: `--fui-GradientSliderInput--direction`,
  sliderProgressVar: `--fui-GradientSliderInput--progress`,
  thumbColorVar: `--fui-GradientSliderInput__thumb--color`,
}

/**
 * Styles for the root slot
 */
const useRootStyles = makeStyles({
  root: {
    position: 'absolute',
    width: `var(${gradientSliderCSSVars.thumbSizeVar})`,
    height: `var(${gradientSliderCSSVars.thumbSizeVar})`,
    cursor: 'pointer',
    pointerEvents: 'auto',
    outlineStyle: 'none',
    forcedColorAdjust: 'none',
    borderRadius: tokens.borderRadiusCircular,
    border: `${tokens.strokeWidthThin} solid ${tokens.colorNeutralForeground4}`,
    boxShadow: tokens.shadow4,
    backgroundColor: tokens.colorNeutralBackground1,
    zIndex: 10,
    '::before': {
      cursor: 'pointer',
      pointerEvents: 'none',
      position: 'absolute',
      inset: '0px',
      borderRadius: tokens.borderRadiusCircular,
      boxSizing: 'border-box',
      content: "''",
      transition : 'border 0.1s ease-in-out',
      border: `${tokens.strokeWidthThickest} solid ${tokens.colorNeutralBackground1}`,
      backgroundColor: `var(${gradientSliderInputCSSVars.thumbColorVar})`,
    },
    [`&[data-selected="true"]::before`]: {
      border: `${tokens.strokeWidthThick} solid ${tokens.colorNeutralBackground1}`,
    },
    [`&[data-selected="true"]`]: {
      zIndex: 10,
      border: `${tokens.strokeWidthThin} solid ${tokens.colorNeutralForeground2BrandSelected}`,
    },
  },
  rootHover: {
    ':hover': {
      zIndex: 12,
    },
    ':hover::before': {
      border: `${tokens.strokeWidthThickest} solid ${tokens.colorNeutralBackground4}`,

    }
  },
  horizontal: {
    transform: 'translateX(-50%)',
    left: `var(${gradientSliderInputCSSVars.sliderProgressVar})`,
  },
  vertical: {
    transform: 'translateY(50%)',
    bottom: `var(${gradientSliderInputCSSVars.sliderProgressVar})`,
  },
});

/**
 * Styles for the Input slot
 */
const useInputStyles = makeStyles({
  input: {
    width: `var(${gradientSliderCSSVars.thumbSizeVar})`,
    height: `var(${gradientSliderCSSVars.thumbSizeVar})`,
    backgroundColor: 'transparent',
    border: 'none',
    cursor: 'pointer',
    // pointerEvents: 'none',
    margin: 0,
    opacity: 0,
    [`:focus-visible ~ .${gradientSliderInputClassNames.root}`]: {
      border: `2px solid ${tokens.colorStrokeFocus2}`,
      outline: `${tokens.strokeWidthThick} solid ${tokens.colorTransparentStroke}`,
      borderRadius: tokens.borderRadiusCircular,
    },
  }
});


/**
 * Apply styling to the GradientSlider slots based on the state
 */
export const useGradientSliderInputStyles = (state: GradientSliderInputState): GradientSliderInputState => {

  const rootStyles = useRootStyles();
  const inputStyles = useInputStyles();

  state.root.className = mergeClasses(
    gradientSliderInputClassNames.root, 
    rootStyles.root,
    state.vertical ? rootStyles.vertical : rootStyles.horizontal,
    state.canSelect ? rootStyles.rootHover : undefined,
    state.root.className
  );

  state.input.className = mergeClasses(
    gradientSliderInputClassNames.input,
    inputStyles.input,
    state.input.className,
  );
  
  // state.thumb.className = mergeClasses(
  //   gradientSliderInputClassNames.thumb,
  //   thumbStyles.thumb,
  //   state.vertical ? thumbStyles.vertical : thumbStyles.horizontal,
  //   state.thumb.className,
  // );

//   useColorSliderStyles_unstable(state);
  return state;
};