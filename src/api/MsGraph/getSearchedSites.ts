
import { SPFx as GraphSPFx, graphfi } from '@pnp/graph'
import "@pnp/graph/search"

import { Site } from '@microsoft/microsoft-graph-types'

import { SpWebContext } from '@/services'
import { uniqueValueFromArray } from '@/utilities'

export type SearchedSiteResult = {
    Title: string;
    Path: string;
    SiteId: string;
    WebId?: string;
    SiteLogo?: string;
    Description?: string;
}

export const getSearchedSites = async (context: SpWebContext, searchValue: string): Promise<SearchedSiteResult[]> => {

    const graph = graphfi().using(GraphSPFx(context))

    const results = await graph.query({
        entityTypes: ["site"],
        size: 500,
        query: {
            queryString: "Title:" + searchValue.trim() + "* AND -webUrl:\"-my.sharepoint.com/personal/\"",
        }
    })

    const uniqueResults = uniqueValueFromArray(results?.[0]?.hitsContainers?.[0]?.hits || [], item => item.resource.id)

    return uniqueResults
        .filter(item => !(item.resource as Site).webUrl.includes("-my.sharepoint.com/personal/"))
        .map((item) => ({
            Title: (item.resource as Site).displayName,
            Path: (item.resource as Site).webUrl,
            SiteId: item.resource.id,
            WebId: undefined,
            SiteLogo: undefined,
            Description: undefined
        })) || []

}