import React, { DetailedHTMLProps, HTMLAttributes } from 'react'

import { Caption1, tokens } from '@fluentui/react-components'

export const ItemCommentError = React.forwardRef<HTMLDivElement, DetailedHTMLProps<HTMLAttributes<HTMLDivElement>, HTMLDivElement>>((props, ref) => {
    const { style, children, ...restProps } = props

    return (    
        <div ref={ref} style={{color: tokens.colorPaletteRedForeground1, ...style}} {...restProps}>
            <Caption1>
                {children}
            </Caption1>
        </div>
    )
})