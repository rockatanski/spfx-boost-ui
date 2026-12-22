import { AadHttpClient, HttpClient, HttpClientResponse, ISPHttpClientOptions } from '@microsoft/sp-http'

import { SpMeetingLocationType } from '@/utilities/Sp/Types/SpMeetingLocation.types'
import { SpWebContext } from '@/services'

type MeetingLocationsResponse = {
    EmptyLocationsHint: string;
    MeetingLocations: MeetingLocationInfo[]
}

type MeetingLocationInfo = {
    LocationType: string;
    MeetingLocation: SpMeetingLocationType;
    RelevanceHint: string;
    RelevanceScore: number;
}

export const getLocations = async (context: SpWebContext, token: string, searchText: string): Promise<SpMeetingLocationType[]> => {

    /**
     * Old implementation using SPHttpClient
     */
    // const requestHeaders: Headers = new Headers({
    //     'Content-type': 'application/json',
    //     'Cache-Control': 'no-cache',
    //     'Authorization': `Bearer ${token}`
    // })

    // const spOpts: ISPHttpClientOptions = {
    //     body: `{"QueryConstraint":{"Query":"${searchText}"},"LocationProvider":32,"BingMarket":"${language}"}`,
    //     headers: requestHeaders
    // }

    // const meetingResponse: HttpClientResponse = await context.httpClient.post(
    //     'https://outlook.office365.com/SchedulingB2/api/v1.0/me/findmeetinglocations', 
    //     HttpClient.configurations.v1, 
    //     spOpts
    // )

    // const json: MeetingLocationsResponse = await meetingResponse.json()

    // return json.MeetingLocations.map(item => item.MeetingLocation)

    const requestHeaders: Headers = new Headers({
        'Content-type': 'application/json',
        'Cache-Control': 'no-cache',
        'Authorization': `authorization,collectspperfmetrics,content-type,x-anchormailbox,x-findmeetinglocations-appname,x-findmeetinglocations-appscenario`
    })

    const language = context.pageContext.cultureInfo.currentUICultureName



    const spOpts: ISPHttpClientOptions = {
        body: `{"QueryConstraint":{"Query":"${searchText}"},"LocationProvider":32,"BingMarket":"${language}"}`,
        headers: requestHeaders
    }

    const aadClient = await context.aadHttpClientFactory.getClient('https://outlook.office365.com')

    const response = await aadClient.post(
        'https://outlook.office365.com/SchedulingB2/api/v1.0/me/findmeetinglocations', 
        AadHttpClient.configurations.v1, 
        spOpts
    )
    
    const LocationsData = await response.json()

    const locations = LocationsData?.MeetingLocations?.map(item => {
        const data = item.MeetingLocation

        return  {
            DisplayName: data.DisplayName,
            LocationUri: data.LocationUri,
            EntityType: data.EntityType,
            Address: {
                Street: data.Address.Street,
                City: data.Address.City,
                State: data.Address.State,
                CountryOrRegion: data.Address.CountryOrRegion,
                PostalCode: data.Address.PostalCode
            },
            Coordinates: {
                Latitude:  data.Coordinates.Latitude,
                Longitude: data.Coordinates.Longitude
            }
        }
    })

    return locations || []

}

