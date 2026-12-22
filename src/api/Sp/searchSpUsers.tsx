import { SPFI } from '@pnp/sp'
import { IClientPeoplePickerQueryParameters, IPeoplePickerEntity } from '@pnp/sp/profiles'
import '@pnp/sp/profiles'

export const searchSpUsers = async(sp: SPFI, searchValue: string, searchQueryParams: Partial<IClientPeoplePickerQueryParameters>): Promise<IPeoplePickerEntity[]> =>  {
   
    const profiles: IPeoplePickerEntity[] = await sp.profiles.clientPeoplePickerSearchUser({
        AllowEmailAddresses: true,
        AllowMultipleEntities: true,
        MaximumEntitySuggestions: 25,
        ...searchQueryParams,
        QueryString: searchValue
    })

    return profiles
}