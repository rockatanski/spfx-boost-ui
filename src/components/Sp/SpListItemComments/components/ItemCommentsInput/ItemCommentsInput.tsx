import React, { useCallback, useEffect, useRef, useState } from 'react'

import { Button, Divider, ForwardRefComponent, Portal } from '@fluentui/react-components'
import { SendFilled, SendRegular, CommentDismissFilled, CommentDismissRegular, bundleIcon } from '@fluentui/react-icons'

import { MentionsInput, Mention, SuggestionDataItem, MentionItem } from "react-mentions"

import { InternalCommentControlType, ItemCommentsInputProps } from './ItemCommentsInput.types'

import { useSpApiHook } from '../../hooks/useSpApiHook'

import { useSpListItemCommentsContext } from '../../context/useItemCommentsContext'
import { convertToMentionsText } from '../../context/convertToMentionsText'

import { GraphPersona } from '../../../GraphPersona/components/GraphPersona/GraphPersona'

import { useItemCommentsInputStyles } from './useItemCommentsInputStyles.styles'

import { getMentionsInputStyle } from './getMentionsInputStyle'

import { ItemCommentError } from '../ItemCommentError/ItemCommentError'
import boostUiStrings from 'BoostUiStrings'

const SendIcon = bundleIcon(SendFilled, SendRegular)
const CommentDismissIcon = bundleIcon(CommentDismissFilled, CommentDismissRegular)

export const ItemCommentsInput: ForwardRefComponent<ItemCommentsInputProps> = React.forwardRef((props, ref) => {
    const { listId, itemId, editComment, disabled, commentActions, store, onAddComment, onEditComment, onUpdateComment } = useSpListItemCommentsContext()

    const { canAdd, canEdit } = commentActions

    const isDisabled = disabled || (editComment ? !canEdit : !canAdd)

    const {addComment, updateComment, getMentionsSuggestions} = useSpApiHook()

    const [error, setError] = useState<string>(undefined)

    const [isSaving, setIsSaving] = useState(false)

    const [commentText, setCommentText] = useState<string>("")
    const commentControl = useRef<InternalCommentControlType>({ mentions: [], text: "" })
    
    const suggestionsMount = useRef<HTMLDivElement>()
    const classes = useItemCommentsInputStyles()

    const hasCommentText = commentText.trim().length > 0
    
    const clearCommentText = () => {
        setCommentText("")
        setError(undefined)
        commentControl.current = { mentions: [], text: "" }
    }

    const onChangeText = useCallback((ev, newValue: string, newPlainTextValue: string, mentions: MentionItem[]) => {

        if (newValue) {

            commentControl.current.text = newPlainTextValue
            commentControl.current.mentions = []

            for (let index = 0; index < mentions.length; index++) {
                const mention = mentions[index]
                commentControl.current.text = commentControl.current.text.replace(mention.display, `@mention{${index}}`)
                commentControl.current.mentions.push({ email: mention.id, name: mention.display.replace("@", "") })
            }
        } else {

            commentControl.current = { mentions: [], text: "" }
        }

        setCommentText(newValue)
    }, [])

    useEffect(() => {
        if (editComment) {
            const mentionsText = convertToMentionsText(editComment)

            setCommentText(mentionsText ?? '')

            commentControl.current = { mentions: editComment?.mentions, text: mentionsText ?? ''}
        } else {
            clearCommentText()
        }

    }, [editComment])
      
    const renderSuggestion = (suggestion: SuggestionDataItem) => {

        return (
            <div className={classes.suggestion}>
                <GraphPersona 
                    userId={suggestion.id as string}
                    primaryText={suggestion.display} 
                    size={'small'} 
                    graphPersonaCard={null}
                    style={{
                        display: 'inline-flex',
                        alignItems: 'center'
                    }}
                 />
            </div>
        )
        
    }

    const getSuggestions = async (search: string, callback: (users: SuggestionDataItem[]) => void) => {
   
        if (search && search.length >= 2) {
            const users = await getMentionsSuggestions(search.length === 2 ? `${search} ` : search)

            return callback(users)
        }

        return callback([])

    }

    const onClickSave = async () => {
        setIsSaving(true)
      
        if (editComment) {
            const result = await updateComment(listId, itemId, editComment.id, commentControl.current)

            if (result.error) {
              
                store.setState(state => ({...state, errors: { ...state.errors, [editComment.id]: boostUiStrings.SpListItemComments.updateFailed}}))

            } else if (result.item) {
                onUpdateComment(result.item)
                clearCommentText()
            }
        } else {
        
            const result = await addComment(listId, itemId, commentControl.current)

            if (result.error) {
                setError(boostUiStrings.SpListItemComments.addFailed)
            } else if (result.item) {
                onAddComment(result.item)
                clearCommentText()
            }

        }

        setIsSaving(false)
    }

    const onClickEditOff = () => {
        onEditComment(undefined)
        clearCommentText()
    }

    return (
        <div className={classes.root}>
            {error && 
                <ItemCommentError>
                    {error}
                </ItemCommentError>
            }
            <Portal>
                <div ref={suggestionsMount}/>
            </Portal>
            <MentionsInput
                value={commentText}
                onChange={onChangeText}
                style={getMentionsInputStyle({disabled: isDisabled})}
                disabled={isSaving || isDisabled}
                allowSuggestionsAboveCursor={true}
                suggestionsPortalHost={suggestionsMount.current}
                className={classes.mentionsInput}
            >
                <Mention
                    trigger="@"
                    data={getSuggestions}
                    renderSuggestion={renderSuggestion}
                    displayTransform={(id, display) => `@${display}`}
                    className={classes.mention}
                />
            </MentionsInput>
            <div className={classes.inputButtonContainer}>
                {editComment && 
                    <>
                        <Button
                            appearance='transparent'
                            style={{padding: 0}}
                            onClick={onClickEditOff} 
                            icon={<CommentDismissIcon fontSize={20} />}
                            disabled={isSaving}
                        />
                        <Divider vertical />
                    </>
                }
                <Button
                    appearance='transparent'
                    style={{ padding: 0 }}
                    onClick={onClickSave} 
                    icon={<SendIcon fontSize={20} />}
                    disabled={isSaving || !hasCommentText}
                />
            </div>
        </div>
    )
})