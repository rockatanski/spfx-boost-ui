import * as React from 'react'
import { Combobox } from '@fluentui/react-components'

import { spfi, SPFx } from '@pnp/sp'
import '@pnp/sp/webs'
import { useSpComponentContext } from '@/services'
import '@pnp/sp/lists'
import '@pnp/sp/fields'
import '@pnp/sp/views'

import { useSpSelect } from '../../../SpPickers/utils/useSpSelect'
import { SpFieldNameMapping } from '../../utils/SpFieldNameMapping'
import { ColumnSelectOption, SpColumnInfo, SpColumnSelectProps, SpColumnSelectState } from './SpColumnSelect.types'

/**
 * Create the state required to render SpColumnSelect.
 */
export const useSpColumnSelect = (props: SpColumnSelectProps, ref: React.Ref<HTMLInputElement>): SpColumnSelectState => {
  const spContext = useSpComponentContext(props)
  const { listId, viewId, select = [], filter, customFilter, ...selectProps } = props
  const web = spContext?.web?.url

  const load = async (): Promise<ColumnSelectOption[]> => {
    const list = spfi(web).using(SPFx(spContext.context)).web.lists.getById(listId)

    let viewFields: string[] | undefined
    if (viewId) {
      const view = await list.views.getById(viewId).fields()
      viewFields = view.Items.map(item => SpFieldNameMapping[item] ?? item)
    }

    const fields = await list.fields.select('Id', 'Title', 'InternalName', 'TypeAsString', ...select).filter(filter || '')<SpColumnInfo[]>()
    const inView = viewFields ? fields.filter(item => viewFields.indexOf(item.InternalName) >= 0) : fields

    return (customFilter ? inView.filter(customFilter) : inView).map(item => ({
      id: item.Id,
      name: item.InternalName,
      type: item.TypeAsString,
      title: item.Title,
    }))
  }

  const { root, options } = useSpSelect(selectProps, ref, { enabled: !!web && !!listId, load, reloadKey: [web, listId, viewId, filter, select.join()].join('|') })

  return {
    components: { root: Combobox },
    root: root as SpColumnSelectState['root'],
    options,
  }
}
