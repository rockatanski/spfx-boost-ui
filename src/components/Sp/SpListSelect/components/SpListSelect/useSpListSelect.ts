import * as React from 'react'
import { Combobox } from '@fluentui/react-components'

import { spfi, SPFx } from '@pnp/sp'
import '@pnp/sp/webs'
import { useSpComponentContext } from '@/services'
import '@pnp/sp/lists'

import { useSpSelect } from '../../../SpPickers/utils/useSpSelect'
import { ListSelectOption, SpListSelectProps, SpListSelectState } from './SpListSelect.types'

const applicationListFilter = "Title ne 'DO_NOT_DELETE_SPLIST_SITECOLLECTION_AGGREGATED_CONTENTTYPES' and startswith(Title,'ConnectionsConfiguration') eq false"

/**
 * Create the state required to render SpListSelect.
 */
export const useSpListSelect = (props: SpListSelectProps, ref: React.Ref<HTMLInputElement>): SpListSelectState => {
  const spContext = useSpComponentContext(props)
  const { select = [], filter, customFilter, ...selectProps } = props
  const web = spContext?.web?.url

  const load = async (): Promise<ListSelectOption[]> => {
    const lists = await spfi(web).using(SPFx(spContext.context)).web.lists
      .expand('RootFolder', 'ParentWeb')
      .select('Id', 'Title', 'RootFolder/ServerRelativeUrl', 'ParentWeb/ServerRelativeUrl', 'BaseTemplate', 'BaseType', 'Hidden', ...select)
      .filter(filter ? filter + ' and ' + applicationListFilter : applicationListFilter)()

    return (customFilter ? lists.filter(customFilter) : lists).map(item => {
      const parentUrl: string = (item as any).ParentWeb.ServerRelativeUrl // eslint-disable-line @typescript-eslint/no-explicit-any
      const listUrl: string = item.RootFolder.ServerRelativeUrl
      return {
        id: item.Id,
        baseTemplate: item.BaseTemplate,
        title: item.Title,
        url: listUrl.slice(parentUrl.length),
        hidden: item.Hidden,
      }
    })
  }

  const { root, options } = useSpSelect(selectProps, ref, { enabled: !!web, load, reloadKey: [web, filter, select.join()].join('|') })

  return {
    components: { root: Combobox },
    root: root as SpListSelectState['root'],
    options,
  }
}
