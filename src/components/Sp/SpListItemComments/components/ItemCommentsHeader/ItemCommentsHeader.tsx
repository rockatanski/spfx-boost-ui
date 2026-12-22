import React from 'react'

import { Button, ForwardRefComponent, Menu, MenuButton, MenuItem, MenuList, MenuPopover, MenuTrigger, Subtitle1 } from '@fluentui/react-components'
import { ArrowClockwiseRegular, bundleIcon, DeleteLinesFilled, DeleteLinesRegular, MoreHorizontalRegular } from '@fluentui/react-icons'

import { useSpListItemCommentsContext } from '../../context/useItemCommentsContext'

import { ItemCommentsHeaderProps } from './ItemCommentsHeader.types'
import { useItemCommentsHeaderStyles } from './useItemCommentsHeaderStyles.styles'

import boostUiStrings from 'BoostUiStrings'

const DeleteAllIcon = bundleIcon(DeleteLinesFilled, DeleteLinesRegular)

export const ItemCommentsHeader: ForwardRefComponent<ItemCommentsHeaderProps> = React.forwardRef((props, ref) => {

    const {showClearAllComments = false, action} = props

    const { onReloadAllComments, onClearAllComments } = useSpListItemCommentsContext()
    
    const classes = useItemCommentsHeaderStyles()

    return (
        <div className={classes.root}>
            <div className={classes.titleContainer}>
                <Subtitle1>
                    {boostUiStrings.Common.comments}
                </Subtitle1>
                <Button 
                    size='small'
                    appearance='transparent'
                    icon={<ArrowClockwiseRegular />}
                    onClick={onReloadAllComments}
                />
                {showClearAllComments &&
                    <Menu>
                        <MenuTrigger>
                            <MenuButton
                                size='small'
                                appearance='transparent'
                                icon={<MoreHorizontalRegular />}
                            />
                        </MenuTrigger>
                        <MenuPopover
                            style={{
                                ['--fui-positioning-slide-distance-y' as string]: '0px'
                            }}
                        >
                            <MenuList>
                                <MenuItem
                                    icon={<DeleteAllIcon />}
                                    onClick={onClearAllComments}
                                >
                                    {boostUiStrings.Common.deleteAllComments}
                                </MenuItem>
                            </MenuList>
                        </MenuPopover>
                    </Menu>
                }
            </div>
            <div>
                {action}
            </div>
        </div>
    )
})