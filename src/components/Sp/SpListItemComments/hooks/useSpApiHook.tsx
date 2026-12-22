import { PrincipalSource, PrincipalType, spfi, SPFx, spPatch, SPQueryable } from "@pnp/sp"
import { body } from "@pnp/queryable"
import '@pnp/sp/webs'
import '@pnp/sp/lists'
import '@pnp/sp/items'
import '@pnp/sp/comments'

import { SpComponentContextProps, useSpComponentContext } from '@/services'

import { getSpErrorMessage, SpItemCommentType } from "@/utilities"
import { searchSpUsers } from "@/api/Sp/searchSpUsers"
import { ICommentInfo } from "@pnp/sp/comments"

export const useSpApiHook = (props: SpComponentContextProps = {}) => {
    const {context, web} = useSpComponentContext(props)

    const sp = spfi(web.url).using(SPFx(context))

    const getAllComments = async (listId: string, itemId: number) => {
        try {
            const comments: SpItemCommentType[] = await sp.web.lists.getById(listId).items.getById(itemId).comments.top(5000)()

            return comments.reverse()
        } catch (_error) {
            return []
        }
    }

    const addComment = async (listId: string, itemId: number, comment: Partial<SpItemCommentType>): Promise<{item: SpItemCommentType, error?: string}> => {
        try {
            const addedComment = await sp.web.lists.getById(listId).items.getById(itemId).comments.add(comment as ICommentInfo)
            const item: SpItemCommentType = await addedComment() 
            return {item}
        } catch (error) {
            return {
                item: undefined,
                error: getSpErrorMessage(error)
            }
        }
    }

    const updateComment = async (listId: string, itemId: number, commentId: string, comment: Partial<SpItemCommentType>): Promise<{item: SpItemCommentType, error?: string}> => {
 
        try {
            await spPatch<unknown>(SPQueryable(sp.web.lists.getById(listId).items.getById(itemId).comments.getById(commentId)), body(comment))

            const item: SpItemCommentType = await sp.web.lists.getById(listId).items.getById(itemId).comments.getById(commentId)()

            return {
                item,
            }
        } catch (error) {
            return {
                item: undefined,
                error: getSpErrorMessage(error)
            }
        }
                                                                                                                                                                                                                                                          
    }

    const deleteComment = async (listId: string, itemId: number, commentId: string): Promise<{error?: string}> => {
        try {
            await sp.web.lists.getById(listId).items.getById(itemId).comments.getById(commentId).delete()
            return undefined
        } catch (error) {
            return {
                error: getSpErrorMessage(error)
            }
        }

    }

    const clearAllComments = async (listId: string, itemId: number): Promise<{error?: string}> => {
        try {
            await sp.web.lists.getById(listId).items.getById(itemId).comments.clear()
            return undefined
        } catch (error) {
            return {
                error: getSpErrorMessage(error)
            }
        }
    }

    const getMentionsSuggestions = async (searchValue: string) => {
        const users = await searchSpUsers(sp, searchValue, {
            MaximumEntitySuggestions: 10,
            PrincipalType: PrincipalType.User,
            PrincipalSource: PrincipalSource.All
        })

        const suggestions = users?.filter(user => user?.EntityData?.Email).map((user) => ({
            display: user.DisplayText,
            id: user.EntityData.Email
        })) ?? []

        return suggestions
    }
    
    return {
        addComment,
        updateComment,
        deleteComment,
        clearAllComments,
        getAllComments,
        getMentionsSuggestions
    }
}