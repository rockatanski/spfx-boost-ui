import React from 'react'

import { Avatar, Tag } from '@fluentui/react-components'

import { LocationRegular, BuildingRegular } from '@fluentui/react-icons'

import { getSecondaryText } from '../../utils/getSecondaryText'
import { SpMeetingLocationType } from '@/utilities/Sp/Types/SpMeetingLocation.types'
import { useSpLocationTagStyles } from './useSpLocationTagStyles'
import boostUiStrings from 'BoostUiStrings'

export const SpLocationTag: React.FC<SpMeetingLocationType> = (props) => {

    const { DisplayName, EntityType, LocationUri } = props

    const classes = useSpLocationTagStyles()
    
    return (
        <Tag 
            value={LocationUri}
            media={
                <Avatar 
                    icon={EntityType === 'Custom' ? <LocationRegular /> : <BuildingRegular />} 
                    aria-label={boostUiStrings.SpLocationPicker.location}
                />
            }
            primaryText={{
                children: DisplayName,
                title: DisplayName,
                className: classes.primaryText
            }}
            size='medium'
            secondaryText={getSecondaryText(props)}
            dismissible
        />
    )
}

