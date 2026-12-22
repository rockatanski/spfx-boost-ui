import React from 'react'

import { unescapeHtml } from '@/utilities/Strings/unescapeHtml'

export const renderCommentText = (comment: string | (string | JSX.Element)[])=> {
    return (
        Array.isArray(comment) ? (
            (comment as (JSX.Element | string)[]).map((item, index) => {
                if (typeof item === 'object') {
                    return item
                } else {
                    const text: string = item.trim();

                    if (text.length) {
                        return (
                            <span key={index} style={{ paddingRight: 5 }}>
                                {unescapeHtml(text)}
                            </span>
                        )
                    }
                }
            })
            ) 
            : 
            <span >
                {unescapeHtml(comment)}
            </span>
    )
}