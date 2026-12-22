import { SPFI } from '@pnp/sp'
import '@pnp/sp/webs'
import '@pnp/sp/lists'
import '@pnp/sp/items'
import { SpLookupType } from '@/utilities'

export const getLookupOptions = async (sp: SPFI, listId: string, lookupField: string): Promise<SpLookupType[]> => {
   
    const items = await sp.web.lists.getById(listId).items.select(lookupField, "Id").orderBy(lookupField, true)()

    const options = items.map(item => {

        return {
            lookupId: item.Id,
            lookupValue: item[lookupField]
        }
    })

    return options
}