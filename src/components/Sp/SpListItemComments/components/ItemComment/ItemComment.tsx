import React, { useEffect } from 'react'

import { ForwardRefComponent, mergeClasses, tokens } from '@fluentui/react-components'

import { useStore } from '@tanstack/react-store'

import regexifyString from 'regexify-string'

import { ItemCommentProps, ItemCommentTextState } from './ItemComment.types'

import { useItemCommentStyles } from './useItemCommentStyles.styles'

import { useSpListItemCommentsContext } from '../../context/useItemCommentsContext'

import { ItemCommentError } from '../ItemCommentError/ItemCommentError'

import { ItemCommentHeader } from '../ItemCommentHeader/ItemCommentHeader'
import { ItemCommentAvatar } from './ItemCommentAvatar'
import { renderCommentText } from './renderCommentText'
import { ItemCommentPopover } from '../ItemCommentPopover/ItemCommentPopover'

export const ItemComment: ForwardRefComponent<ItemCommentProps> = React.forwardRef((props, ref) => {
    const { item, isSelected, isMyComment } = props

    const { layout, store } = useSpListItemCommentsContext()

    const error = useStore(store, state => state.errors[item.id])

    const [commentText, setCommentText] = React.useState<ItemCommentTextState>(undefined)

    const classes = useItemCommentStyles()

    useEffect(() => {
        try {
            if ((item.mentions.length as number) === 0) {
                setCommentText(item.text)
            } else {
                const result = regexifyString({
                    pattern: /@mention&#123;\d+&#125;/g,
                    decorator: (match, index) => {
                        const mention = item.mentions[index]
                        const mentionName = `@${mention.name}`
                        return <span style={{paddingRight: 5, textWrap: 'nowrap', fontWeight: 600}}>{mentionName}</span>
                    },
                    input: item.text
                }) as (JSX.Element | string)[]

                setCommentText(result)
            }
        } catch (error) {
            console.error("Error fetching comments:", error)
        }
    }, [item])

    return (
        <div 
            data-comment-id={item.id} 
            className={mergeClasses(classes.root, layout === 'chat' && classes.rootChat)}
        >   
            {layout === 'list' ?
                <ItemCommentPopover item={item} isMyComment={isMyComment} isSelected={isSelected}>
                    <div
                        className={mergeClasses(classes.commentBox, isSelected && classes.commentBoxSelected)}
                        style={{
                            display: 'grid',
                            gridTemplateColumns: 'auto 1fr',
                            backgroundColor: isMyComment ? tokens.colorBrandBackground2 : tokens.colorNeutralBackground1,
                            gap: 6,
                        }}
                    >
                        <div>
                            <ItemCommentAvatar id={item.author.email} />
                        </div>
                        <div 
                            style={{
                                display: 'grid'
                            }}
                        >
                            <ItemCommentHeader className={isMyComment && 'cr-comment-my-chat'} item={item} isMyComment={isMyComment} />
                                <div className={classes.commentText}>
                                    {renderCommentText(commentText)}
                                </div>
                        </div>
                    </div>
                </ItemCommentPopover>
                :
                <>
                    {!isMyComment && <ItemCommentAvatar id={item.author.email} />}
                    <div
                        style={{
                            display: 'flex',
                            flexDirection: 'column',
                            textAlign: isMyComment ? 'end' : undefined,
                            placeItems: isMyComment ? 'end' : undefined,
                            width: '100%'
                        }}
                    >
                        <ItemCommentHeader item={item} isMyComment={isMyComment} />
                        <ItemCommentPopover item={item} isMyComment={isMyComment} isSelected={isSelected}>
                            <div 
                                className={mergeClasses(
                                    classes.commentText, 
                                    classes.commentBox, 
                                    isSelected && classes.commentBoxSelected
                                )}
                                style={{
                                    width: 'fit-content',
                                    backgroundColor: isMyComment ? tokens.colorBrandBackground2 : tokens.colorNeutralBackground1,
                                    marginLeft: isMyComment ? 34 : 0,
                                    marginRight: isMyComment ? 0 : 28
                                }}
                            >
                                {renderCommentText(commentText)}
                            </div>
                        </ItemCommentPopover>
                    </div>
                </>
            }
            {error && 
                <ItemCommentError className={isMyComment && 'cr-comment-my-chat'}>
                    {error}
                </ItemCommentError>
            }
        </div>
    )
})
