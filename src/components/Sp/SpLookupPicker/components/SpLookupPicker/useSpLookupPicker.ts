import * as React from 'react'

import { spfi, SPFx } from '@pnp/sp'
import '@pnp/sp/webs'
import '@pnp/sp/lists'
import '@pnp/sp/items'

import { getLookupOptions } from '../../utils/getLookupOptions'
import { useSpComponentContext } from '@/services'
import { SpLookupType } from '@/utilities'
import { SpLookupPickerProps, SpLookupPickerState } from './SpLookupPicker.types'
import { getSpTagPickerControlProps, useSpTagPicker } from '../../../SpPickers/utils/useSpTagPicker'
import boostUiStrings from 'BoostUiStrings'

const keyOf = (item: SpLookupType) => String(item.lookupId)

/**
 * Create the state required to render SpLookupPicker.
 */
export const useSpLookupPicker = (props: SpLookupPickerProps, ref: React.Ref<HTMLDivElement>): SpLookupPickerState => {
  const { listId, fieldname = 'ID' } = props
  const spContext = useSpComponentContext(props)

  const [items, setItems] = React.useState<SpLookupType[]>()

  const base = useSpTagPicker<SpLookupType>(props, getSpTagPickerControlProps(props, ['listId', 'fieldname']), ref, {
    keyOf,
    findOption: value => items?.find(item => keyOf(item) === value),
    inputLabel: boostUiStrings.SpLookupPicker.searchLabel,
    debounce: 0,
  })

  // the lookup values are loaded when the popup opens the first time
  React.useEffect(() => {
    if (!base.open || items) return
    const sp = spfi(spContext.web.url).using(SPFx(spContext.context))
    getLookupOptions(sp, listId, fieldname).then(setItems).catch(() => setItems([]))
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [base.open])

  const search = base.query.toLowerCase()
  const selectedKeys = base.selectedOptions.map(keyOf)
  const options = items?.filter(item =>
    selectedKeys.indexOf(keyOf(item)) < 0 && (!search || item.lookupValue?.toString().toLowerCase().includes(search))
  )

  return { ...base, options }
}
