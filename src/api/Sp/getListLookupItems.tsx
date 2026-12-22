import { SPFI } from '@pnp/sp'
import '@pnp/sp/webs'
import '@pnp/sp/lists'
import '@pnp/sp/items'

export type ListLookupItemResult = {
    ID: number;
    FileRef: string;
    FileLeafRef: string;
    DocIcon: string;
}

export const getListLookupItems = async (sp: SPFI, listId: string, lookupField: string, elementId: string | number, select?: string[]): Promise<ListLookupItemResult[]> => {

    const items = await sp.web.lists.getById(listId).items.select('ID', 'FileLeafRef', ...(select || [])).filter(lookupField + 'Id eq ' + elementId).orderBy('ID', true)()

    return items
}