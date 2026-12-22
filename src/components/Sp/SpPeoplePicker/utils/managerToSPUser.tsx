
import { Group, Person } from '@microsoft/microsoft-graph-types';
import boostUiStrings from 'BoostUiStrings'
import { SpUserType } from '@/utilities'

export const managerToSPUser = (item: Person & Group) => {

    const user: SpUserType = {
        id: null,
        title: item.displayName,
        email: item.userPrincipalName,
        jobTitle: item.jobTitle,
        sip: item.mail.toLowerCase(),
        picture: '',
        department: boostUiStrings.SpPickers.myManager,
    }

    return user
}