'use client';

import { makeResetStyles, makeStyles, mergeClasses } from '@griffel/react';
import { tokens } from '@fluentui/react-theme';
import type { SlotClassNames } from '@fluentui/react-utilities';

import { GradientSliderSlots, GradientSliderState } from './GradientSlider.types';

import { TRANSPARENT_PATTERN_URL as TRANSPARENT_IMAGE_URL } from '../../../../../styles/transparentPattern';

export const gradientSliderClassNames: SlotClassNames<GradientSliderSlots> = {
    root: 'fui-GradientSlider',
    rail: 'fui-GradientSlider__rail',
    pointer: 'fui-GradientSlider__pointer'
};

export const gradientSliderCSSVars = {
    sliderDirectionVar: `--fui-GradientSlider--direction`,
    railColorVar: `--fui-GradientSlider__rail--color`,
    railSizeVar: `--fui-GradientSlider__rail--size`,
    thumbSizeVar: `--fui-GradientSlider__thumb--size`
};

/**
 * Styles for the root slot
 */
const useRootStyles = makeResetStyles({
  display: 'flex',
  position: 'relative',
  touchAction: 'none',
  alignItems: 'center',
  justifyItems: 'center',
  minHeight: '32px',
  minWidth: '32px',
  [gradientSliderCSSVars.railSizeVar]: '20px'
});

/**
 * Styles for the rail slot
 */

const useRailStyles = makeStyles({
  rail: {
    pointerEvents: 'all',
    position: 'relative',
    forcedColorAdjust: 'none',
    width: '100%',
    cursor: 'pointer',
    outlineWidth: '1px',
    outlineStyle: 'solid',
    outlineColor: tokens.colorTransparentStroke,
    border: `1px solid ${tokens.colorNeutralStroke1}`,
    backgroundImage: `var(${gradientSliderCSSVars.railColorVar})`,
    '::before': {
      content: "''",
      position: 'absolute',
      top: '0',
      right: '0',
      bottom: '0',
      left: '0',
      zIndex: -1,
      backgroundImage: `url("${TRANSPARENT_IMAGE_URL}")`,
      backgroundRepeat: 'repeat'
    }
  },
  horizontal: {
    width: '100%',
    height: `var(${gradientSliderCSSVars.railSizeVar})`,
    '::before': {
      left: '-1px',
      right: '-1px',
      height: `var(${gradientSliderCSSVars.railSizeVar})`,
    },
  },
  vertical: {
    width: `var(${gradientSliderCSSVars.railSizeVar})`,
    height: '100%',
    '::before': {
      width: `var(${gradientSliderCSSVars.railSizeVar})`,
      top: '-1px',
      bottom: '1px',
    },
  },
});

const useShapeStyles = makeStyles({
  rounded: {
    borderRadius: tokens.borderRadiusMedium,
  },
  square: {
    borderRadius: tokens.borderRadiusNone,
  },
});

/**
 * 
 * Pointer styles
 * @returns 
 */
const usePointerStyles = makeStyles({
    pointer: {
      display: 'none',
      position: 'absolute',
      pointerEvents: 'none',
      borderRadius: tokens.borderRadiusCircular,
      width: `var(${gradientSliderCSSVars.thumbSizeVar})`,
      height: `var(${gradientSliderCSSVars.thumbSizeVar})`,
      background: tokens.colorNeutralBackground1,
      '::before': {
          cursor: 'pointer',
          pointerEvents: 'none',
          position: 'absolute',
          inset: '0px',
          borderRadius: tokens.borderRadiusCircular,
          boxSizing: 'border-box',
          content: "''",
          transition : 'border 0.1s ease-in-out',
          border: `${tokens.strokeWidthThick} solid ${tokens.colorNeutralBackgroundAlpha}`,
      }
    },
    vertical: {
        transform: 'translateY(50%)'
    },
    horizontal: {
        transform: 'translateX(-50%)'
    }
});
/**
 * Apply styling to the GradientSlider slots based on the state
 */
export const useGradientSliderStyles = (state: GradientSliderState): GradientSliderState => {

    const rootStyles = useRootStyles();
    const railStyles = useRailStyles();
    const shapeStyles = useShapeStyles();
    const pointerStyles = usePointerStyles();

    const shapeClass = state.shape === 'rounded' ? shapeStyles.rounded : shapeStyles.square;

    state.root.className = mergeClasses(gradientSliderClassNames.root, rootStyles, state.root.className);
    state.rail.className = mergeClasses(
        gradientSliderClassNames.rail, 
        railStyles.rail,
        shapeClass,
        state.vertical ? railStyles.vertical : railStyles.horizontal,
        state.rail.className
    );

    state.pointer.className = mergeClasses(
        gradientSliderClassNames.pointer, 
        pointerStyles.pointer,
        state.vertical ? pointerStyles.vertical : pointerStyles.horizontal,
        state.pointer.className
    );

    //   useColorSliderStyles_unstable(state);
    return state;
};