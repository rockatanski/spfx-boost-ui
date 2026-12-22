import boostUiStrings from 'BoostUiStrings'
import { SpUserType } from "@/utilities"

const strings = boostUiStrings.SpPickers

/** Placeholders for the current user, the manager and the direct reports */
export const tokenSuggestions: [SpUserType, SpUserType, SpUserType] = [
    {
        id: null,
        title: strings.currentUser,
        email: '',
        jobTitle: '',
        sip: '@me',
        picture: '',
        department: '',
    },
    {
        id: null,
        title: strings.manager,
        email: '',
        jobTitle: '',
        sip: '@manager',
        picture: '',
        department: strings.ofCurrentUser,
    },
    {
        id: null,
        title: strings.directReports,
        email: '',
        jobTitle: '',
        sip: '@directReports',
        picture: '',
        department: strings.ofCurrentUser,
    }
]
