import React, { useCallback } from 'react'
import { clamp, mergeCallbacks, slot, useControllableState, useEventCallback, useMergedRefs } from '@fluentui/react-utilities'
import { ColorStop, GradientSliderProps, GradientSliderState } from './GradientSlider.types'
import { gradientSliderCSSVars } from './useGradientSliderStyles.styles';

import { useFluent } from '@fluentui/react-components';

import { cloneDeep, debounce } from '@microsoft/sp-lodash-subset/lib/index';

import { TinyColor } from '@ctrl/tinycolor';

import { GradientSliderInput } from '../GradientSliderInput/GradientSliderInput';
import { useDragArray } from '../../utils/useDragArray';
import { getGradientColorAtHSV } from '../../utils/getGradientColorAtHSV';

export const useGradientSlider = (props: GradientSliderProps, ref: React.Ref<HTMLDivElement>): GradientSliderState => {

    const { 
        value, 
        defaultValue, 
        defaultActiveIndex, 
        activeIndex: activeIndexProp, 
        onChange, 
        dir, 
        ...restProps 
    } = props

    const [colors, setColors] = useControllableState<ColorStop[]>({
        defaultState: defaultValue,
        state: value,
        initialState: [
            { color: { h: 0, s: 100, v: 50 }, stop: 0 },
            { color: { h: 240, s: 100, v: 50 }, stop: 100 }
        ]
    })

    const [activeIndex, setActiveIndex] = useControllableState<number>({
        defaultState: defaultActiveIndex,
        state: activeIndexProp,
        initialState: 0
    })

    const {
        onDragStart,
        onDragStop,
        getCleanArray,
        updateDragArray,
        dragId,
        dragArray,
        getItemId
    } = useDragArray<ColorStop>();

    const currentColors = dragArray || colors;

    const pointerRef = React.useRef<HTMLDivElement>(null)

    const {
        shape = 'rounded',
        vertical,
        // Slots
        rail,
        pointer
    } = props;

    const { targetDocument } = useFluent();

    const rootRef = React.useRef<HTMLDivElement>(null);

    const getPosition = (ev: PointerEvent | React.MouseEvent) => {
        const rect = rootRef.current?.getBoundingClientRect()

        if (rect) {
            const pos = vertical ? 
                ((rect.bottom - ev.clientY) / rect.height) * 100 
                : 
                ((ev.clientX - rect.left) / rect.width) * 100

            return clamp(pos, 0, 100)
        }

        return 0
    }
      
    const debouncedOnChange = useCallback(
        debounce((ev, value) => {
            onChange?.(
                ev as any, 
                value
            )
        }, 2),
        [onChange]
    )

    const requestColorChange = useEventCallback((ev: PointerEvent) => {
        const pos = getPosition(ev);

        if (dragId === undefined) return;

        const newColors = [...dragArray]
        const dragDropMoveIndex = newColors.findIndex(color => color.id === dragId)

        if (dragDropMoveIndex === -1) return;

        updateDragArray(prevArray => {
            const updatedArray = [...prevArray];

            updatedArray[dragDropMoveIndex] = {
                ...updatedArray[dragDropMoveIndex],
                stop: pos
            }
            return updatedArray.sort((a, b) => a.stop - b.stop);
        })

        debouncedOnChange(ev, {
            value: getCleanArray(),
            activeIndex: dragDropMoveIndex
        })

    })

    const handleDocumentPointerMove = React.useCallback(
        (event: PointerEvent) => {
            requestColorChange(event)  
        },
        [requestColorChange]
    )

    const handleDocumentPointerUp = useEventCallback(() => {

        const activeIndex = dragArray?.findIndex(c => c.id === dragId) ?? null;

        setColors(getCleanArray())

        onChange?.(
            undefined as any, 
            {
                value: getCleanArray(),
                activeIndex: activeIndex
            }
        )

        setActiveIndex(activeIndex)

        onDragStop()

        rootRef.current?.focus()

        targetDocument?.removeEventListener('pointermove', handleDocumentPointerMove);
    })
   
    const handleRootOnPointerDown: React.PointerEventHandler<HTMLDivElement> = useEventCallback((ev) => {
        ev.stopPropagation()
        ev.preventDefault()

        const index = (ev.currentTarget as any).dataset.index
        if (index === undefined) {
            return;
        }
        onDragStart(colors, index)

        setActiveIndex(index)

        onChange?.(ev, {value: colors, activeIndex: index})

        rootRef.current?.focus()

        targetDocument?.addEventListener('pointermove', handleDocumentPointerMove);
        targetDocument?.addEventListener('pointerup', handleDocumentPointerUp, { once: true });
    })

    const handleRootOnKeyDown = useEventCallback((ev: React.KeyboardEvent<HTMLDivElement>) => {
      
        if (dragArray !== undefined) {
            return;
        }

        const activeItem = colors[activeIndex]
        const newColors = cloneDeep(colors);

        switch (ev.key) {
            case 'ArrowUp':
                ev.preventDefault()

                  if (activeIndex < colors.length - 1) {
                    const nextIndex = clamp(activeIndex + 1, 0, colors.length - 1)

                    setActiveIndex(nextIndex)

                    onChange?.(ev, {value: colors, activeIndex: nextIndex})
                }
                break;
            case 'ArrowDown':
                ev.preventDefault();

                if (activeIndex > 0) {
                    const nextIndex = clamp(activeIndex - 1, 0, colors.length - 1)

                    setActiveIndex(nextIndex)

                    onChange?.(ev, {value: colors, activeIndex: nextIndex})
                }

                break;
            case 'ArrowLeft':
            case 'ArrowRight':
                ev.preventDefault()

                const direction = ev.key === 'ArrowLeft' ? -1 : 1;
                const newPos = clamp(activeItem.stop + direction, 0, 100);
  
                newColors[activeIndex] = { ...activeItem, stop: newPos };
                const sortedColors = newColors.sort((a, b) => a.stop - b.stop);
                
                const newIndex = sortedColors.findIndex(c => 
                    Math.abs(c.stop - newPos) < 0.01 &&
                    c.color.h === activeItem.color.h &&
                    c.color.s === activeItem.color.s &&
                    c.color.v === activeItem.color.v
                );

                setColors(sortedColors)
                setActiveIndex(newIndex)
                onChange?.(ev, {value: sortedColors, activeIndex: newIndex})
                break;
            case 'Delete':
                ev.preventDefault()

                if (colors.length > 2) {
                    newColors.splice(activeIndex, 1)

                    setColors(newColors)

                    onChange?.(ev, {
                        value: newColors, 
                        activeIndex: clamp(activeIndex, 0, colors.length - 2)
                    })
                }
  
                break;

            default:
                break;
        }

    })
    
    const onClick = (ev: React.MouseEvent) => {

        const pos = getPosition(ev);

        const color = getGradientColorAtHSV(pos, colors as any)

        const newColors = cloneDeep(colors)

        const newIndex = newColors.findLastIndex(color => pos > color.stop) + 1;

        newColors.splice(newIndex, 0, { color: new TinyColor(color).toHsv(), stop: pos })

        setColors(newColors)
        setActiveIndex(newIndex)
        onChange?.(ev, {value: newColors, activeIndex: newIndex})

    }

    const onMouseMove = (ev: React.MouseEvent) => {

        if (pointerRef.current) {

            const pos = getPosition(ev)
    
            pointerRef.current?.style.setProperty(vertical ? 'top' : 'left', `calc(${pos}% )`)
      
            pointerRef.current.style.display = 'block'

            if (vertical) {
                pointerRef.current.style.top = `calc(${pos}% )`
            } else {
                pointerRef.current.style.left = `calc(${pos}% )`
            }

            const color = getGradientColorAtHSV(pos, currentColors as any)
  
            pointerRef.current.style.backgroundColor = color;
        }

    }

    const onMouseLeave = (ev: React.MouseEvent) => {
        if (pointerRef.current) {
            pointerRef.current.style.display = 'none';
        }
    }

    const state: GradientSliderState = {
        shape,
        vertical,
        value: colors,
        components: {
            rail: 'div',
            root: 'div',
            pointer: 'div'
        },
        root: slot.always({...restProps, ref}, {
            elementType: 'div'
        }),
        rail: slot.always(rail, { 
            elementType: 'div' 
        }),
        pointer: slot.always(pointer, {
            elementType: 'div'
        }),
        thumbs: currentColors.map((color, index) => {
            const id = getItemId(index);
            const isSelected = dragId !== undefined ? dragId === id : index === activeIndex

            return (
                <GradientSliderInput 
                    key={id ?? index} 
                    color={color.color} 
                    stop={color.stop}
                    isSelected={isSelected}
                    data-id={id}
                    data-index={index}
                    canSelect={dragId === undefined}
                    onPointerDown={handleRootOnPointerDown}
                />
            )
        })

    }
    
    const rootVariables = {
        [gradientSliderCSSVars.sliderDirectionVar]: vertical ? '180deg' : dir === 'ltr' ? '-90deg' : '90deg',
        [gradientSliderCSSVars.railColorVar]: 'linear-gradient(to right, ' + currentColors.map(c => `${new TinyColor(c.color).toRgbString()} ${c.stop}%`).join(', ') + ')',
        [gradientSliderCSSVars.thumbSizeVar]: '20px'
    }

    state.root.ref = useMergedRefs(rootRef, state.root.ref)
    state.root.tabIndex = 0
    state.root.style = {
        ...rootVariables,
        ...state.root.style,
        outline: 'none'
    }

    state.root.onKeyDown = mergeCallbacks(state.root.onKeyDown, handleRootOnKeyDown);

    state.rail.onClick = mergeCallbacks(state.rail.onClick, onClick);
    state.rail.onMouseMove = mergeCallbacks(state.rail.onMouseMove, onMouseMove);
    state.rail.onMouseLeave = mergeCallbacks(state.rail.onMouseLeave, onMouseLeave);

    state.pointer.ref = useMergedRefs(pointerRef, state.pointer.ref);

    return state;
}