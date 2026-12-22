import { SpMeetingLocationType } from "@/utilities/Sp/Types/SpMeetingLocation.types"

export const getSecondaryText = (location: SpMeetingLocationType): string => {
    const { Address } = location
    
    return Address ? 
        [Address.Street, Address.City, Address.State, Address.CountryOrRegion].filter(item => !!item).join(', ') 
        : 
        undefined
}