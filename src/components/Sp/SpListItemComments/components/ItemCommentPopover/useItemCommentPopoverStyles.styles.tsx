import { makeStyles, tokens } from '@fluentui/react-components'

export const useItemCommentPopoverStyles = makeStyles({
    popoverSurface: {
        display: 'flex',
        padding: '2px',
        alignItems: 'center',
        zIndex: 100,
        gap: tokens.spacingHorizontalXXS
    }
})