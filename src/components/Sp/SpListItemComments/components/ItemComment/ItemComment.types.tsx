import { SpItemCommentType } from '@/utilities'

export type ItemCommentProps = {
    item: SpItemCommentType;
    /**
     * Indicates if the comment is selected
     * @default false
     */
    isSelected?: boolean;
    /**
     * Indicates if the comment is from the current user
     * @default false
     */
    isMyComment?: boolean;
}

export type ItemCommentTextState = (JSX.Element | string)[] | string