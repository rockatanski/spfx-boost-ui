import * as React from 'react'
import { Combobox } from '@fluentui/react-components'

import { spfi, SPFx } from '@pnp/sp'
import '@pnp/sp/webs'
import '@pnp/sp/lists'
import '@pnp/sp/content-types/web'
import '@pnp/sp/content-types/list'

import { useSpComponentContext } from '@/services'

import { useSpSelect } from '../../../SpPickers/utils/useSpSelect'
import { ContentTypeSelectOption, SpContentTypeSelectProps, SpContentTypeSelectState } from './SpContentTypeSelect.types'
import boostUiStrings from 'BoostUiStrings'

/**
 * Create the state required to render SpContentTypeSelect.
 */
export const useSpContentTypeSelect = (props: SpContentTypeSelectProps, ref: React.Ref<HTMLInputElement>): SpContentTypeSelectState => {
  const { listId, contentTypeFilter, contentTypeSelect, ...selectProps } = props
  const spContext = useSpComponentContext(props)

  const load = async (): Promise<ContentTypeSelectOption[]> => {
    const web = spfi(spContext.web.url).using(SPFx(spContext.context)).web
    const contentTypes = listId ? web.lists.getById(listId).contentTypes : web.contentTypes
    const result = await contentTypes.filter(contentTypeFilter || 'Sealed eq false').select(contentTypeSelect ?? '*')()
    return result.map(item => ({ id: item.StringId, title: item.Name }))
  }

  const { root, options } = useSpSelect(
    { placeholder: boostUiStrings.SpContentTypeSelect.placeholder, ...selectProps },
    ref,
    { enabled: !!spContext?.web?.url, load, reloadKey: [spContext?.web?.url, listId, contentTypeFilter, contentTypeSelect].join('|') }
  )

  return {
    components: { root: Combobox },
    root: root as SpContentTypeSelectState['root'],
    options,
  }
}
