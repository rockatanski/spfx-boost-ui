import { makeStyles, tokens } from '@fluentui/react-components'

export const useDigitalClockSectionStyles = makeStyles({
    section: {
        marginLeft: tokens.spacingVerticalXS, 
        marginRight: tokens.spacingVerticalXS
    },
    options: {
        justifyContent: 'center',
        borderRadius: tokens.borderRadiusSmall
    },
    disabled: {
        cursor: 'default',
        justifyContent: 'center',
        borderRadius: tokens.borderRadiusSmall
    },
    caption1: {
        display: 'flex', 
        justifyContent: 'center'
    },
    selected: {
        '&:hover': {
            color: tokens.colorNeutralForeground1,
            backgroundColor: tokens.colorBrandBackgroundInvertedSelected
        },
        justifyContent: 'center',
        color: tokens.colorNeutralForeground1,
        backgroundColor: tokens.colorBrandBackgroundInvertedSelected,
        borderRadius: tokens.borderRadiusSmall
    },
    divider: {
        height: '100%', 
        marginLeft: '0px',
        marginRight: '0px', 
        flexGrow: 0
    }
})