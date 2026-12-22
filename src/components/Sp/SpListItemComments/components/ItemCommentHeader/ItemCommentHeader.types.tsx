import { DetailedHTMLProps } from "react";
import { ItemCommentProps } from "../ItemComment/ItemComment.types";

export type ItemCommentHeaderProps = Pick<ItemCommentProps, 'item' | 'isMyComment'> & DetailedHTMLProps<React.HTMLAttributes<HTMLDivElement>, HTMLDivElement>