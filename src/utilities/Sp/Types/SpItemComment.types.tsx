import { ICommentInfo } from '@pnp/sp/comments/types'

export type SpItemCommentType = Omit<ICommentInfo, 'mentions'> & {
    modifiedDate: string;
    mentions: {
        loginName?: string;
        email: string
        name: string
    }[];
}