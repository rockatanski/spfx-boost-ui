import React from 'react'

import { ForwardRefComponent } from '@fluentui/react-components'

import { GraphPersona } from '../../../GraphPersona/components/GraphPersona/GraphPersona'

type ItemCommentAvatar = {
    id: string;
    // display: string;
}

export const ItemCommentAvatar: ForwardRefComponent<ItemCommentAvatar> = React.forwardRef((props, ref) => {

    return (
        <GraphPersona 
            userId={props.id as string}
            size={'small'} 
            graphPersonaCard={null}
            avatar={{
                style: {
                    marginRight: 0
                }
            }}
            style={{
                display: 'inline-flex',
                alignItems: 'center'
            }}
        />
    )
})