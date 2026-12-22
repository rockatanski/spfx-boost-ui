import React from 'react'

import { Persona, TagPickerOption } from '@fluentui/react-components'

import { BuildingRegular, LocationRegular } from '@fluentui/react-icons'

import { useSpLocationOptionStyles } from './useSpLocationOptionStyles.styles'

import { getSecondaryText } from '../../utils/getSecondaryText'

import { SpMeetingLocationType } from '@/utilities/Sp/Types/SpMeetingLocation.types'

export const SpLocationOption: React.FC<SpMeetingLocationType> = (props) => {
    const classes = useSpLocationOptionStyles()

    const { LocationUri, DisplayName, EntityType } = props
    
    return (
        <TagPickerOption value={LocationUri} text={DisplayName} className={classes.pickerOption}>
            <Persona
                name={DisplayName}
                secondaryText={getSecondaryText(props)}
                size='medium'
                color='colorful'
                avatar={{
                    color: 'colorful',
                    initials: null,
                    icon: EntityType === 'Custom' ? <LocationRegular /> : <BuildingRegular />,
                    shape: 'square'
                }}
            />
        </TagPickerOption>
    )
}

