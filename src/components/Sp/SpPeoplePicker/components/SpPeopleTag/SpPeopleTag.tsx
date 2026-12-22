import React from 'react'

import { 
    Avatar, 
    Spinner,
    Tag, 
    TagProps 
} from '@fluentui/react-components'

import { SpUserType } from '@/utilities'
import boostUiStrings from 'BoostUiStrings'

export const SpPeopleTag: React.FC<SpUserType & Pick<TagProps, 'className'> & { disabled?: boolean }> = (props) => (
    <Tag 
    value={props.id}
    media={(
        props.id === null || props.id === undefined ?
            <Spinner size='tiny' />
            :
            <Avatar 
                size={20} 
                color='colorful' 
                name={props.title} 
                initials={props.sip?.startsWith('@') ? '' : undefined}
            />
    )}
    size='small'
    shape='circular'
    dismissible={props.id !== null && props.id !== undefined}
    dismissIcon={{ 'aria-label': boostUiStrings.SpPickers.remove }}
    className={props.className}
    disabled={props.disabled}
    > 
        {props.title}
    </Tag>
)