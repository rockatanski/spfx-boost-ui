import { formatCommentDate } from '../../utils/formatCommentDate'
import React from 'react'

import { Caption1, Caption1Strong, ForwardRefComponent, mergeClasses } from '@fluentui/react-components'


import { ItemCommentHeaderProps } from './ItemCommentHeader.types'
import { useItemCommentHeaderStyles } from './useItemCommentHeaderStyles.styles'

import boostUiStrings from 'BoostUiStrings'

export const ItemCommentHeader: ForwardRefComponent<ItemCommentHeaderProps> = React.forwardRef((props, ref) => {
    const { item, isMyComment, className, ...restProps } = props

    const classes = useItemCommentHeaderStyles()

    return (
        <div className={mergeClasses(classes.commentAuthor, className)} {...restProps}>
            {!isMyComment && 
                <Caption1Strong>{item.author.name}</Caption1Strong>
            }
            <Caption1>
                {
                    formatCommentDate(item.createdDate, { timeStyle: 'short' })
                }
                {item.modifiedDate && 
                    <span 
                        style={{marginLeft: 4}}
                        title={
                            `${boostUiStrings.Common.edited}: ${formatCommentDate(item.modifiedDate, { dateStyle: 'short', timeStyle: 'short' })}`
                        }
                    > 
                        {boostUiStrings.Common.edited}
                    </span>
                }
            </Caption1>
        </div>
    )
})