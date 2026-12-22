import { Group, Person } from '@microsoft/microsoft-graph-types'

import { SPFx as GraphSPFx, graphfi } from '@pnp/graph'
import '@pnp/graph/users'
import { SpWebContext } from '@/services'

export const getMyManager = async (context: SpWebContext, selectProperties: string[] = []) => {
    let myManager: Person & Group

    try {
        const graph = graphfi().using(GraphSPFx(context))

        const manager = graph.me.manager
        myManager = await (selectProperties.length ? manager.select(...selectProperties) : manager)()

    } catch (_error) {
        // console.error(_error)
    }

    return myManager
}