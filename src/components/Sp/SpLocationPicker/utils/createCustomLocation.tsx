import { SpMeetingLocationType } from "@/utilities/Sp/Types/SpMeetingLocation.types"

export const createCustomLocation = (name: string, LocationUri?: string): SpMeetingLocationType => ({
    DisplayName: name,
    LocationUri: LocationUri ?? 'custom',
    EntityType: 'Custom',
    Address: null,
    Coordinates: {
        Latitude: null,
        Longitude: null
    }
})