import * as React from 'react'
import { useId } from '@fluentui/react-components'
import { getIntrinsicElementProps, slot, useMergedRefs } from '@fluentui/react-utilities'
import { Store } from '@tanstack/react-store'
import { useOverlayScrollbars } from 'overlayscrollbars-react'

import { SCROLLBAR_HIDE_DELAY, SpItemCommentType } from '@/utilities'
import { useSpComponentContext } from '@/services'

import { useSpApiHook } from '../../hooks/useSpApiHook'
import { SpListItemCommentsProps, SpListItemCommentsState, SpListItemCommentStore } from './SpListItemComments.types'

/**
 * Create the state required to render SpListItemComments.
 */
export const useSpListItemComments = (props: SpListItemCommentsProps, ref: React.Ref<HTMLDivElement>): SpListItemCommentsState => {
  const spContext = useSpComponentContext(props)
  const { web } = spContext
  const {
    context: _context,
    web: _web,
    listId,
    itemId,
    disabled = false,
    commentActions,
    header = undefined,
    layout = 'list',
    scrollArea: _scrollArea,
    ...rest
  } = props

  const { canAdd = true, canEdit = true, canRemoveOwn = true, canRemoveOther = true } = commentActions ?? {}

  const [comments, setComments] = React.useState<SpItemCommentType[] | undefined>(undefined)
  const [editComment, setEditComment] = React.useState<SpItemCommentType | null>(null)

  const store = React.useMemo(() => new Store<SpListItemCommentStore>({ errors: {} }), [])
  const { getAllComments, clearAllComments } = useSpApiHook(props)

  const scrollControl = React.useRef({ isFirstRender: true, hasEndAnchor: true })
  const scrollRef = React.useRef<HTMLDivElement>(null)
  const componentId = useId()

  const [initialize, osInstance] = useOverlayScrollbars({
    defer: true,
    options: { scrollbars: { autoHide: 'leave', autoHideDelay: SCROLLBAR_HIDE_DELAY } },
  })

  React.useEffect(() => {
    initialize(scrollRef.current)
  }, [initialize])

  React.useEffect(() => {
    if (itemId !== undefined) getAllComments(listId, itemId).then(setComments)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  const onReloadAllComments = async (): Promise<void> => {
    setComments(undefined)
    setEditComment(null)
    const all = await getAllComments(listId, itemId)
    scrollControl.current = { hasEndAnchor: true, isFirstRender: true }
    setComments(all)
  }

  const onAddComment = (comment: SpItemCommentType) => {
    scrollControl.current.hasEndAnchor = true
    setComments(prev => [...(prev ?? []), comment])
  }

  const onUpdateComment = (comment: SpItemCommentType) => {
    setComments(prev => prev?.map(item => (item.id === comment.id ? comment : item)))
    setEditComment(null)
  }

  const onDeleteComment = (commentId: string) => {
    if (editComment?.id === commentId) setEditComment(null)
    setComments(prev => prev?.filter(item => item.id !== commentId))
  }

  const onClearAllComments = async (): Promise<void> => {
    await clearAllComments(listId, itemId)
    setComments([])
  }

  // scroll to the newest comment on load and after adding one
  const scrollToBottom = (element: Element) => {
    if (element?.children.length && scrollControl.current.hasEndAnchor) {
      element.scroll({ top: element.scrollHeight, behavior: scrollControl.current.isFirstRender ? 'instant' : 'smooth' })
      scrollControl.current = { hasEndAnchor: false, isFirstRender: false }
    }
  }

  React.useLayoutEffect(() => {
    const content = osInstance()?.elements().content
    if (!content) return
    const resizeObserver = new ResizeObserver(entries => scrollToBottom(entries?.[0]?.target))
    resizeObserver.observe(content)
    return () => resizeObserver.disconnect()
  })

  const scrollAreaSlot = slot.always(props.scrollArea, { elementType: 'div' })
  scrollAreaSlot.ref = useMergedRefs(scrollAreaSlot.ref, scrollRef)

  return {
    components: { root: 'div', scrollArea: 'div' },
    root: slot.always(getIntrinsicElementProps('div', { ref, ...rest }), { elementType: 'div' }),
    scrollArea: scrollAreaSlot,
    spContext,
    comments,
    editComment,
    currentUserEmail: web?.user?.email,
    showInput: canAdd || canEdit,
    showClearAll: canRemoveOwn && canRemoveOther,
    header,
    contextValue: {
      componentId,
      listId,
      itemId,
      layout,
      editComment,
      disabled,
      commentActions: { canAdd, canEdit, canRemoveOwn, canRemoveOther },
      store,
      onAddComment,
      onEditComment: (comment?: SpItemCommentType) => setEditComment(comment ?? null),
      onUpdateComment,
      onDeleteComment,
      onReloadAllComments,
      onClearAllComments,
    },
  }
}
