import React, { useMemo } from 'react'

import { TagPickerOption } from '@fluentui/react-components'

import { useVirtualizer } from '@tanstack/react-virtual';

import { FluentIconNames } from '../../utils/FluentIconNames'
import { FluentIconRenderer } from '@/components/Display';
import type { FluentIconType } from '../FluentIconsPicker/FluentIconsPicker.types';

const SUFFIX: Record<FluentIconType, string> = { regular: 'Regular', filled: 'Filled', color: 'Color' }

type FluentIconsPickerListProps = {
    query?: string;
    /** Icon styles to show; all when empty */
    iconTypes?: FluentIconType[];
}

export const FluentIconsPickerList = (props: FluentIconsPickerListProps) => {
    const { query = "", iconTypes } = props
    const typeKey = (iconTypes ?? []).join(',')

    const parentRef = React.useRef<HTMLDivElement>(null)

    const iconsPerRow = parentRef.current ? Math.max(Math.floor(parentRef.current?.clientWidth / 40), 1) : 5

    const items = useMemo(() => {
        const suffixes = (iconTypes ?? []).map((type) => SUFFIX[type])
        const byType = suffixes.length ? FluentIconNames.filter((iconName) => suffixes.some((suffix) => iconName.endsWith(suffix))) : FluentIconNames
        // "add circle" finds AddCircle...: spaces are ignored
        const search = query.toLowerCase().replace(/\s+/g, '')
        if (search) {
            return byType.filter((iconName) => iconName.toLowerCase().includes(search))
        }

        return byType
    // eslint-disable-next-line react-hooks/exhaustive-deps
    } , [query, typeKey])
    
    const virtualizer = useVirtualizer({
        count: items.length,
        getScrollElement: () => parentRef.current,
        estimateSize: () => 36,
        getItemKey: (index) => items[index],
        overscan: 5,
        lanes: iconsPerRow
    })

    const virtualItems = virtualizer.getVirtualItems()

    return (
        <div
            ref={parentRef}
            style={{
                display: 'flex',
                flexFlow: 'wrap',
                height: '100%',
                width: '100%',
                position: 'relative',
                overflow: 'auto'
            }}
        >
            <div
                style={{
                    height: `${virtualizer.getTotalSize()}px`,
                    width: '100%',
                    position: 'relative',
                    padding: '4px'
                }}
            >
                <div
                    style={{
                        transform: `translateY(${virtualItems[0]?.start}px)`,
                        height: 'auto',
                        width: 'auto',
                        position: 'absolute',
                        display: 'grid',
                        gridTemplateColumns: `repeat(${iconsPerRow}, 1fr)`,
                        gridAutoRows: 'min-content'
                    }}
                >
                    {virtualItems.map((virtualRow) => {
                        const iconName = items[virtualRow.index]

                        return (
                            <TagPickerOption 
                                key={iconName} 
                                value={iconName} 
                                media={<FluentIconRenderer iconName={iconName} />} 
                                text={iconName} 
                                style={{
                                    fontSize: 'inherit'
                                }}
                            />
                        )
                    })}
                </div>
            </div>
        </div>
    )
}