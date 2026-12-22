import React from 'react';
import { InfoRegular } from '@fluentui/react-icons';

import { EditorShortcutDoc } from '../EditorShortcutDoc/EditorShortcutDoc';
import { Button, Popover, PopoverSurface, PopoverTrigger, Tooltip } from '@fluentui/react-components';

import { IconButtonProps } from './IconButtons.types';

export const DocPopover: React.FC<IconButtonProps> = (props) => {
    const { size, tooltipShowDelay } = props

    return (
        <Popover withArrow>
            <PopoverTrigger disableButtonEnhancement>
                <Tooltip content="Keyboard Shortcuts" relationship='label' showDelay={tooltipShowDelay}>
                    <Button icon={<InfoRegular />} appearance='subtle' size={size}/>
                </Tooltip>
            </PopoverTrigger>

            <PopoverSurface tabIndex={-1} style={{ maxHeight: "400px", overflowY: "auto"}}> 
                <EditorShortcutDoc />
            </PopoverSurface>
        </Popover>
    )
}