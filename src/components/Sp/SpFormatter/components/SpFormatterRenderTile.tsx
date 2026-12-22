import * as React from 'react';

import { SpFormatterRendererProps, useSpFormatter } from '../useSpFormatter';
import { TableSelectionCell } from '@fluentui/react-components';
import boostUiStrings from 'BoostUiStrings'

export const SpFormatterRenderTile: React.FC<React.PropsWithChildren<SpFormatterRendererProps & {
    selected?: boolean;
    onSelect?: () => void;
}>> = (props) => {
    const {children, selected, onSelect, ...restProps} = props;

    const {
        renderRowOrTile,
        viewCf
    } = useSpFormatter(restProps)

    const tileProps = viewCf?.tileProps
    return (
        <div
            style={{
                position: 'relative',
                minHeight: tileProps?.height ?? 196,
                minWidth: tileProps?.width ?? 254,
            }}
        >
            {tileProps?.hideSelection !== true && (
                <TableSelectionCell
                    type={'checkbox'}
                    checked={selected}
                    onClick={(ev) => {
                        ev.preventDefault()
                        ev.stopPropagation()
                        onSelect?.()
                    }} 
                    style={{
                        position: 'absolute',
                        left: 'auto',
                        top: 0,
                        right: 0,
                        margin: '6px',
                        zIndex: 1
                    }}
                    // className={mergeClasses(cellClasses.selectionCell)}
                    // className={mergeClasses(cellClasses.stickyCell, cellClasses.selectionCell)}
                    checkboxIndicator={{ 
                        'aria-label': boostUiStrings.SpFormatter.selectRow,
                        shape: 'circular',
                        size: 'large',
                        // className: selected ? '' : cellClasses.hidden,
                        // disabled: !canSelect 
                    }}
                />
            )}
            {renderRowOrTile()}
        </div>
    );
}