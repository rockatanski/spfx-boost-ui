import React from 'react'

import { Button, Persona, TagPickerOption } from '@fluentui/react-components'
import { OpenRegular } from '@fluentui/react-icons'


import { SpSitePickerItem } from '../SpSitePicker/SpSitePicker.types'
import { UNIQUE_ID } from '../../utils/contants'

import { useSpSiteOptionsStyles } from './useSpSiteOptionsStyles.styles'
import boostUiStrings from 'BoostUiStrings'

export const SpSiteOption: React.FC<SpSitePickerItem> = ({[UNIQUE_ID]: value, Title, Description, SiteLogo, Path}) => {
    const classes = useSpSiteOptionsStyles()
    
    return (
        <TagPickerOption value={value} text={Title} className={classes.pickerOption}>
            <Persona
                name={Title}
                secondaryText={Description}
                size='small'
                color='colorful'
                avatar={{
                        image: SiteLogo ? {src: SiteLogo} : undefined, 
                        color: 'colorful',
                        name: Title,
                        initials:  Title.startsWith('@') ? '' : undefined,
                        shape: 'square'
                }}
            />
            <Button 
                as={'a'} 
                className={classes.buttonLink}
                href={Path} 
                rel='noopener noreferrer' 
                size='small'
                appearance='transparent' 
                icon={<OpenRegular fontSize={20} />} 
                aria-label={boostUiStrings.SpSitePicker.openSite}
                onClick={(ev: React.MouseEvent) => ev.stopPropagation()}
            />
        </TagPickerOption>
    )
}
