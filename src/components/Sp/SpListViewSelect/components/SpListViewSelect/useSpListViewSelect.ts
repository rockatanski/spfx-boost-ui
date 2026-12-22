import * as React from 'react'
import { Combobox } from '@fluentui/react-components'

import { spfi, SPFx } from '@pnp/sp'
import '@pnp/sp/webs'
import { useSpComponentContext } from '@/services'
import '@pnp/sp/lists'
import '@pnp/sp/views'

import { useSpSelect } from '../../../SpPickers/utils/useSpSelect'
import { ListViewSelectOption, SpListViewSelectProps, SpListViewSelectState } from './SpListViewSelect.types'

/**
 * Create the state required to render SpListViewSelect.
 */
export const useSpListViewSelect = (props: SpListViewSelectProps, ref: React.Ref<HTMLInputElement>): SpListViewSelectState => {
  const spContext = useSpComponentContext(props)
  const { listId, select = [], filter, ...selectProps } = props
  const web = spContext?.web?.url

  const load = async (): Promise<ListViewSelectOption[]> => {
    const views = await spfi(web).using(SPFx(spContext.context)).web.lists.getById(listId).views
      .select('Id', 'Title', ...select)
      .filter(filter || '')()
    return views.map(item => ({ id: item.Id, title: item.Title }))
  }

  const { root, options } = useSpSelect(selectProps, ref, { enabled: !!web && !!listId, load, reloadKey: [web, listId, filter, select.join()].join('|') })

  return {
    components: { root: Combobox },
    root: root as SpListViewSelectState['root'],
    options,
  }
}
