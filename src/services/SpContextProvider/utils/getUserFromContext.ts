import { SpWebContext } from '../SPContext.types'
import { SpUserType } from '@/utilities'

export const getUserFromContext = (context: SpWebContext): SpUserType => {
    const {user: contextUser, legacyPageContext: contextLegacy} = context.pageContext

    const user: SpUserType = {
        id: contextLegacy.userId,
        email: contextUser.email,
        department: '',
        jobTitle: '',
        picture: contextLegacy.userPhotoCdnBaseUrl,
        sip: contextUser.loginName,
        title: contextUser.displayName
    }

    return user
}