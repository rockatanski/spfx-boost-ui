import { PopoverTriggerProps } from "@fluentui/react-components"

import { ItemCommentProps } from "../ItemComment/ItemComment.types"

export type ItemCommentPopoverProps = Pick<ItemCommentProps, 'item' | 'isSelected' | 'isMyComment'> & {
    children: PopoverTriggerProps['children']
}