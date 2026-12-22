import { SPFI } from "@pnp/sp"
import "@pnp/sp/webs"
import "@pnp/sp/site-users/web"

export const getSpUserId = async (sp: SPFI, loginName: string): Promise<string> => {
    
    const user = await sp.web.ensureUser(loginName)

    return String(user.Id)
}