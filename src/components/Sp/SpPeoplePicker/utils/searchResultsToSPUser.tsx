import { IPeoplePickerEntity } from '@pnp/sp/profiles'

import { SpUserType } from '@/utilities'

export const searchResultsToSPUser = (item: IPeoplePickerEntity) => {
    
    const {Title: jobTitle, Email: sip, Department: department} = item.EntityData

    const user: SpUserType = {
        id: null,
        title: item.DisplayText,
        email: item.Description,
        jobTitle,
        sip: sip?.toLowerCase() || item.Key,
        picture: '',
        department
    }  

    return user
}