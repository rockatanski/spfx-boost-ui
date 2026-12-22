import { GraphFI } from "@pnp/graph"

import "@pnp/graph/users"
import "@pnp/graph/files"

export const ensureFile = async (graph: GraphFI, path: string): Promise<boolean> => {

    let response: boolean = true;
    
    try {
        await graph.me.drive.getItemByPath(path).select('id')()
    } catch (_error) {

        response = false
    }

    return response
}