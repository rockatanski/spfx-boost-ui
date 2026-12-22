/** @jsxRuntime automatic */
/** @jsxImportSource @fluentui/react-jsx-runtime */
import { formatCommentDate } from '../../utils/formatCommentDate'
import * as React from 'react'
import { Divider } from '@fluentui/react-components'
import { assertSlots } from '@fluentui/react-utilities'
import type { ForwardRefComponent } from '@fluentui/react-utilities'
//@ts-ignore
import 'overlayscrollbars/styles/overlayscrollbars.css'

import boostUiStrings from 'BoostUiStrings'
import { SPContext } from '@/services'
import { isSameDay } from '@/utilities'

import { ItemComment } from '../ItemComment/ItemComment'
import { ItemCommentsInput } from '../ItemCommentsInput/ItemCommentsInput'
import { ItemCommentsHeader } from '../ItemCommentsHeader/ItemCommentsHeader'
import { SpListItemCommentsProvider } from '../../context/useItemCommentsContext'

import type { SpListItemCommentsProps, SpListItemCommentsSlots } from './SpListItemComments.types'
import { useSpListItemComments } from './useSpListItemComments'
import { useSpListItemCommentsInnerStyles, useSpListItemCommentsStyles } from './useSpListItemCommentsStyles.styles'

/**
 * Comments of a SharePoint list item: read, add, edit, delete, @mentions.
 */
export const SpListItemComments: ForwardRefComponent<SpListItemCommentsProps> = React.forwardRef((props, ref) => {
  const state = useSpListItemComments(props, ref as React.Ref<HTMLDivElement>)
  useSpListItemCommentsStyles(state)
  const classes = useSpListItemCommentsInnerStyles()
  assertSlots<SpListItemCommentsSlots>(state)

  const { comments, editComment } = state

  return (
    // the inner components (input, avatars, menu) read context and web from here, also without a SpContextProvider
    <SPContext.Provider value={state.spContext}>
      <SpListItemCommentsProvider value={state.contextValue}>
        <state.root>
          <ItemCommentsHeader showClearAllComments={state.showClearAll} {...state.header} />
          <state.scrollArea>
            <div className={classes.commentsContainer}>
              {comments?.map((comment, index) => (
                <React.Fragment key={comment.id}>
                  {(index === 0 || !isSameDay(new Date(comment.createdDate), new Date(comments[index - 1].createdDate))) && (
                    <div className={classes.dateDivider}>
                      <Divider className={classes.dividerText}>
                        {formatCommentDate(comment.createdDate, { dateStyle: 'short' })}
                      </Divider>
                    </div>
                  )}
                  <ItemComment
                    item={comment}
                    isSelected={editComment?.id === comment.id}
                    isMyComment={comment.author.email === state.currentUserEmail}
                  />
                </React.Fragment>
              ))}
            </div>
          </state.scrollArea>
          {state.showInput && <ItemCommentsInput />}
        </state.root>
      </SpListItemCommentsProvider>
    </SPContext.Provider>
  )
})

SpListItemComments.displayName = 'SpListItemComments'
