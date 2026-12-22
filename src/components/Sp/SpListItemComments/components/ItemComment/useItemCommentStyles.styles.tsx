import { makeStyles, tokens, } from '@fluentui/react-components'

export const useItemCommentStyles = makeStyles({
    root: {
        display: 'grid',
        flexShrink: 0,
        width: '100%',
        overflowWrap: 'anywhere'
    },
    rootList: {

        // '& .cr-comment-mymessage': {
        //     display: 'flex',
        //     width: 'auto',
        //     backgroundColor: tokens.colorBrandBackground2,
        // },
        // '& .cr-comment-message': {
        //     display: 'flex',
        //     width: 'auto',
        //     backgroundColor: tokens.colorNeutralBackground1,
        // }
    },
    rootChat: {
     
        display: 'flex',
        gap: '6px'
    
        // '& .cr-comment-my-chat': {
        //     placeSelf: 'flex-end',
        // },
        // '& .cr-comment-mymessage': {
        //     placeSelf: 'flex-end',
        //     textAlign: 'end',
        //     backgroundColor: tokens.colorBrandBackground2,
        //     marginLeft: tokens.spacingHorizontalXL,
            
        // },
        // '& .cr-comment-message': {
        //     backgroundColor: tokens.colorNeutralBackground1,
        //     marginRight: tokens.spacingHorizontalXL
        // }
    },
    
    commentBox: {
        position: 'relative',
        padding: tokens.spacingVerticalS,
        backgroundColor: tokens.colorNeutralBackground1,
        borderRadius: '4px',
        boxShadow: tokens.shadow2
    },
    chatCommentWrapper: {

    },
    chatCommentContainer: {

    },
    commentBoxSelected: {
        '::after': {
            content: '""',
            display: 'block',
            position: 'absolute',
            top: tokens.spacingVerticalNone,
            bottom: tokens.spacingVerticalNone,
            left: tokens.spacingHorizontalNone,
            right: tokens.spacingHorizontalNone,
            border: `${tokens.strokeWidthThick} solid ${tokens.colorCompoundBrandStrokePressed}`,
            borderRadius: tokens.borderRadiusLarge,
        }
    },
    commentText: {
        display: 'inline'
    }
})

// margin: 0px;
//     width: 90%;