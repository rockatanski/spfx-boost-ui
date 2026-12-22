import React, { forwardRef } from 'react'

import {
    Tree,
    TreeItem,
    TreeItemLayout,
    makeStyles,
    tokens
} from '@fluentui/react-components'

import { ForwardRefComponent } from '@fluentui/react-components'
import { TagLockRegular } from '@fluentui/react-icons'
import { SpTaxonomyPickerTreeProps } from './SpTaxonomyPickerTree.types'
import { getTermLabel } from '../../utils/getTermLabel'
import boostUiStrings from 'BoostUiStrings'

const useStyles = makeStyles({
    pickerTreeItem: {
        ':active': {
            backgroundColor: tokens.colorTransparentBackground
        }
    
    }
})

export const SpTaxonomyPickerTree: ForwardRefComponent<SpTaxonomyPickerTreeProps> = forwardRef((props, ref) => {
    const classes = useStyles()
    const {state} = props

    return (
        <Tree 
            key={state.checkedItems.join('')} //state.multiselect ? undefined : 
            aria-label={boostUiStrings.SpTaxonomyPicker.treeLabel}
            selectionMode={state.multiselect ? 'multiselect' : 'single'}
            onCheckedChange={state.onCheckedChange}
            checkedItems={state.checkedItems}
            openItems={state.openItems}
            onOpenChange={state.onTreeOpenChange}
        >
            {state.terms?.map((term) => {
                const hasChildren = !!term.children?.length
                const label = getTermLabel(term, props.language)
                const isAvailable = term.isAvailableForTagging.find(item => item.setId === props.state.termsetId)?.isAvailable

                return (
                    <TreeItem 
                        key={term.id}
                        value={term.id}
                        itemType={hasChildren ? 'branch' : 'leaf'}
                    >
                        <TreeItemLayout 
                            selector={
                                isAvailable ? 
                                {
                                    input: {
                                        role: 'treeinput',
                                        disabled: !isAvailable,
                                    }
                                }
                                :
                                null
                            }
                            iconBefore={isAvailable ? null : <TagLockRegular style={{ paddingLeft: tokens.spacingHorizontalXS }}/>}
                            // iconBefore={<TagRegular />}
                            className={classes.pickerTreeItem}
                        >
                            {label}
                        </TreeItemLayout>
                        {hasChildren && <SpTaxonomyPickerTree state={{...props.state, terms: term.children}} language={props.language}/>}
                    </TreeItem>
                )
            })}
        </Tree>
    )
})