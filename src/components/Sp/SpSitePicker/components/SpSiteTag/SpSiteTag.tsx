import React from 'react'

import { 
    Avatar, 
    Spinner,
    Tag, 
    TagProps
} from '@fluentui/react-components'

import { SpSitePickerItem } from '../SpSitePicker/SpSitePicker.types'

import { UNIQUE_ID } from '../../utils/contants'
import boostUiStrings from 'BoostUiStrings'

export const SpSiteTag: React.FC<SpSitePickerItem & Pick<TagProps, 'className'>> = (props) => {
    const { [UNIQUE_ID]: value, Title, SiteLogo } = props
    
    return (
        <Tag 
            value={value}
            media={(
                value === null || value === undefined ?
                    <Spinner size='tiny' />
                    :
                    <Avatar 
                        image={SiteLogo ? {src: SiteLogo} : undefined}
                        size={20}
                        color='colorful' 
                        shape='square'
                        name={Title} 
                        initials={Title.startsWith('@') ? '' : undefined}
                    />
            )}
            size='small'
            shape='rounded'
            dismissible
            dismissIcon={{ 'aria-label': boostUiStrings.SpPickers.remove }}
            className={props.className}
        >
            {Title}
        </Tag>
    )
}