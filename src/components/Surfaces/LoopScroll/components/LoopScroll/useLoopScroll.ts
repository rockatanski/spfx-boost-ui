import React from 'react'

import { mergeCallbacks, mergeClasses, slot, useMergedRefs } from '@fluentui/react-components'
import { LoopScrollProps, LoopScrollState } from './LoopScroll.types'
import { useEffect, useLayoutEffect } from 'react'

export const useLoopScroll = (props: LoopScrollProps, ref: React.Ref<HTMLDivElement>): LoopScrollState => {
    const [height, setHeight] = React.useState<number>()
    const [initialLoaded, setInitialLoaded] = React.useState<boolean>(false)

    const rootRef = React.useRef<HTMLDivElement | null>(null)
    const contentRef = React.useRef<HTMLDivElement | null>(null)

    const { 
        surroundingBackup = 1, 
        scrollOnClick = true, 
        onClickItem,
        children, 
        ...restProps
    } = props 

    const backupHeight = height * surroundingBackup

    const handleScroll = React.useCallback(() => {
        if (rootRef.current) {
            const scroll = rootRef.current.scrollTop

            if (scroll < backupHeight || scroll >= backupHeight + height) {
                rootRef.current.scrollTop = backupHeight + (scroll % height)
            }
        }
    }, [height])

    const scrollTo = (index: number = 0) => {
        const content: HTMLElement = contentRef.current.querySelector('[data-scroll-id="' + index +'"]')
        if (content) {
            rootRef.current.scrollTo({
                top: content.offsetTop,
                behavior: 'smooth'
            })
        }

    }

    useEffect(() => {
        if(contentRef.current && rootRef.current) {
    
          scrollTo(props.scrollIndex)

        }
    }, [props.scrollIndex])

    useLayoutEffect(() => {
        if(contentRef.current && rootRef.current) {
      
          if (height === contentRef.current.offsetHeight) {
            if (!initialLoaded && props.scrollIndex !== undefined) {
      
              const content: HTMLElement = contentRef.current.querySelector('[data-scroll-id="' + props.scrollIndex +'"]')
              
              rootRef.current.scrollTop = content?.offsetTop ?? backupHeight

            } else {

               rootRef.current.scrollTop = backupHeight

            }

            setInitialLoaded(true)

          }
       
        }
    }, [height])

    useLayoutEffect(() => {
        if(contentRef.current && rootRef.current) {
            setHeight(contentRef.current?.offsetHeight)
        }
    })

    const rootSlot = slot.always({...restProps, ref}, {
        defaultProps: {
            onClick: (ev: React.MouseEvent) => {
                const elemData = (ev.target as HTMLElement).dataset
                const scrollId = elemData?.scrollId

                if (elemData?.scrollDisabled !== 'true' && scrollId !== undefined) {
                    if (scrollOnClick) {
                        scrollTo(Number(scrollId))
                    }
                    onClickItem?.(ev, Number(scrollId))   
                }
            }
        },
        elementType: 'div'
    })

    rootSlot.ref = useMergedRefs(rootSlot.ref, rootRef)
    
    rootSlot.style = {...rootSlot.style, height}
    rootSlot.onScroll = mergeCallbacks(rootSlot.onScroll, handleScroll)


    const contentSlot = slot.always(null, {
        defaultProps: {
          ref: contentRef,
        },
        elementType: 'div'
    })
 
    return {
        root: rootSlot,
        content: contentSlot,
        components: {root: 'div', content: 'div'},
        surroundingBackup
    }
}