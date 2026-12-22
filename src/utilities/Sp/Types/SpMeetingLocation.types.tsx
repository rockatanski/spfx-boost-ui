export type SpMeetingLocationType = {
    DisplayName: string;
    LocationUri: string;
    EntityType: string;
    Address: {
        Street: string;
        City: string;
        State: string;
        CountryOrRegion: string;
        PostalCode: string;
    }
    Coordinates: {
        Latitude:  number;
        Longitude: number;
    }
}