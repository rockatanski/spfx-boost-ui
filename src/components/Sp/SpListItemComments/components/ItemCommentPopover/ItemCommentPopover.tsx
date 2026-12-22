import React from 'react'

import { ForwardRefComponent, Popover, PopoverSurface, PopoverTrigger, ToggleButton, tokens } from '@fluentui/react-components'

import {
    EditFilled,
    EditRegular,
    DeleteFilled,
    DeleteRegular,
    bundleIcon
} from '@fluentui/react-icons'

import { useSpListItemCommentsContext } from '../../context/useItemCommentsContext'
import { useSpApiHook } from '../../hooks/useSpApiHook'

import { ItemCommentPopoverProps } from './ItemCommentPopover.types'
import { useItemCommentPopoverStyles } from './useItemCommentPopoverStyles.styles'

const EditIcon = bundleIcon(EditFilled, EditRegular)
const DeleteIcon = bundleIcon(DeleteFilled, DeleteRegular)

export const ItemCommentPopover: ForwardRefComponent<ItemCommentPopoverProps> = React.forwardRef((props, ref) => {
    const { children, isSelected, isMyComment, item } = props

    const { listId, itemId, disabled, commentActions, onEditComment, onDeleteComment } = useSpListItemCommentsContext()

    const { canEdit, canRemoveOwn, canRemoveOther } = commentActions

    const hasEditButton = (!disabled && isMyComment) ? canEdit : false
    const hasRemoveButton = (!disabled || isMyComment) ? canRemoveOwn : canRemoveOther

    const { deleteComment } = useSpApiHook()

    const classes = useItemCommentPopoverStyles()

    const onClickDelete = async () =>{
        await deleteComment(listId, itemId, item.id)
    
        onDeleteComment(item.id)
    }

    return (
        <Popover 
            positioning={{
                position: 'above',
                align: 'end',
                overflowBoundary: 'clippingParents'
            }} 
            size='small'
            open={(hasEditButton || hasRemoveButton) ? undefined : false}
            openOnHover
            closeOnScroll 
            mouseLeaveDelay={0}
            inline
        >
            <PopoverTrigger>
                {children}
            </PopoverTrigger>
            <PopoverSurface
                className={classes.popoverSurface}
                style={{
                    filter: `drop-shadow(0 0 2px ${tokens.colorNeutralShadowAmbient}) drop-shadow(0 2px 2px ${tokens.colorNeutralShadowKey})`
                }}
            >
                {hasEditButton && 
                    <ToggleButton
                        icon={<EditIcon fontSize={20} />}
                        appearance="transparent"
                        checked={isSelected}
                        size="small"
                        onClick={() => {
                            onEditComment(isSelected ? undefined : item)
                        }}
                    />
                }
                {hasRemoveButton &&
                    <ToggleButton
                        icon={<DeleteIcon fontSize={20} />}
                        appearance="transparent"
                        size="small"
                        onClick={onClickDelete}
                    />
                }
            </PopoverSurface>
        </Popover>
    )
})
