
import { Person } from '@microsoft/microsoft-graph-types'

import { SPFx, graphfi } from '@pnp/graph'
import '@pnp/graph/users'

import { SpWebContext } from '@/services'

export const getDirectReports = async (context: SpWebContext, selectProperties: string[] = undefined) => {

    const graph = graphfi().using(SPFx(context));

    const directReports: Person[] = await graph.me.directReports.select(...selectProperties)()

    return directReports

}