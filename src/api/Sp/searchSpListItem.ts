import { SPFI } from '@pnp/sp'
import { ISearchQuery, ISearchResult, SearchResults } from '@pnp/sp/search'
import '@pnp/sp/search'

export type SearchSpListItemResults = Omit<SearchResults, 'PrimarySearchResults'> & {
  PrimarySearchResults: (ISearchResult & {ListItemID?: string})[]
}

export const searchSpListItem = async (sp: SPFI, listId: string, searchText: string, isDocumentLibrary: boolean = false): Promise<SearchSpListItemResults> => {

  /**
  * Search promise
  */
  const searchValue = searchText.split(' ').join('*+')
// (contentclass:${isDocumentLibrary ? 'STS_ListItem_DocumentLibrary*' : 'STS_ListItem*'})
  const searchPromise = sp.search(<ISearchQuery>{
      Querytext: `(${searchValue}* OR ListItemID:${searchValue}*) (NormListID: ${listId})`,
      RowLimit: 50000,
      SelectProperties: ['ListItemID'],
      EnableStemming: true,
      EnableInterleaving: true,
      TrimDuplicates: false,
      ClientType: 'sug_SPListInline'
  })

  return searchPromise

}