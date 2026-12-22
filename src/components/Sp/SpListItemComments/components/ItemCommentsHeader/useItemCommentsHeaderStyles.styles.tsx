import { makeStyles, tokens } from '@fluentui/react-components'

export const useItemCommentsHeaderStyles = makeStyles({
    root: {
        display: 'flex',
        backgroundColor: 'inherit',
        justifyContent: 'space-between',
        alignItems: 'center',
        paddingTop: tokens.spacingVerticalSNudge,
        paddingBottom: tokens.spacingVerticalXL
    },
    titleContainer: {
        display: 'flex',
        alignItems: 'flex-end',
        gap: tokens.spacingVerticalSNudge
    }
})
