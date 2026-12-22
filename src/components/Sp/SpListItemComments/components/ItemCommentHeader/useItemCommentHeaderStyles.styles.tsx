import { makeStyles, tokens } from '@fluentui/react-components'

export const useItemCommentHeaderStyles = makeStyles({
    commentAuthor: {
        display: 'inline-flex', 
        gap: '4px', 
        color: tokens.colorNeutralForeground3
    }
})