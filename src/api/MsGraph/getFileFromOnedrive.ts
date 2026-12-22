import { GraphFI } from "@pnp/graph"

import "@pnp/graph/users"
import "@pnp/graph/files"

import { readFileAsync, AnyObject } from "@/index"

type IFileType = 'text' | 'json' | 'buffer' 

export const getFileFromOnedrive = async <T = string | AnyObject | ArrayBuffer>(graph: GraphFI, path: string, type: IFileType = 'text'): Promise<T> => {

    let response: unknown

    try {
        const fileContents: Blob = await graph.me.drive.getItemByPath(path).getContent()
        const content: ArrayBuffer = await readFileAsync(fileContents)

        const decoder = new TextDecoder('utf-8')

        if (type === 'text') {
            response = decoder.decode(content)
        } else if (type === 'json') {
            response = JSON.parse(decoder.decode(content))
        } else if (type === 'buffer') {
            response = content
        }
    } catch (_error) {
        // console.error(e)
    }

    return response as T
}