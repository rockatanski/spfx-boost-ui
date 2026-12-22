import { SpComponentContextProps, SPContextValue } from '@/services'
import type * as React from 'react'
import type { ComponentProps, ComponentState, Slot } from '@fluentui/react-components'
import { SpItemCommentType } from '@/utilities'
import { Store } from '@tanstack/react-store'

export type SpListItemCommentsSlots = {
  root: NonNullable<Slot<'div'>>;
  /** Scroll area with the comments */
  scrollArea: NonNullable<Slot<'div'>>;
}

export type SpListItemCommentsCommentActions = {
  canAdd?: boolean;
  canEdit?: boolean;
  canRemoveOwn?: boolean;
  canRemoveOther?: boolean;
}

export type SpListItemCommentsProps = ComponentProps<Partial<SpListItemCommentsSlots>> & SpComponentContextProps & {
  /** Id of the list */
  listId: string;
  /** Id of the list item */
  itemId: number;
  disabled?: boolean;
  /**
   * 'chat': own comments on the right, 'list': all comments on the left
   * @default 'list'
   */
  layout?: 'chat' | 'list';
  /** What the user may do (all true by default) */
  commentActions?: SpListItemCommentsCommentActions;
  /** Extra action in the header */
  header?: {
    action: React.ReactNode;
  };
}

/** Value of the context used by the inner comment components */
export type SpListItemCommentsContextValue = Pick<SpListItemCommentsProps, 'listId' | 'itemId' | 'disabled' | 'layout' | 'commentActions'> & {
  componentId: string;
  store: Store<SpListItemCommentStore>;
  editComment: SpItemCommentType;
  onAddComment: (comment: SpItemCommentType) => void;
  onEditComment: (comment: SpItemCommentType) => void;
  onUpdateComment: (comment: SpItemCommentType) => void;
  onDeleteComment: (commentId: string) => void;
  onReloadAllComments: () => void;
  onClearAllComments: () => void;
}

export type SpListItemCommentStore = {
  errors: {
    [key: string]: string;
  }
}

export type SpListItemCommentsState = ComponentState<SpListItemCommentsSlots> & {
  /** `context` / `web` props merged with the SpContextProvider, passed on to the inner components */
  spContext: SPContextValue;
  /** Comments, undefined while loading */
  comments: SpItemCommentType[] | undefined;
  editComment: SpItemCommentType | null;
  /** Email of the current user (own comments) */
  currentUserEmail: string | undefined;
  /** Input visible (canAdd or canEdit) */
  showInput: boolean;
  /** Clear all is allowed (canRemoveOwn and canRemoveOther) */
  showClearAll: boolean;
  header: SpListItemCommentsProps['header'];
  contextValue: SpListItemCommentsContextValue;
}
