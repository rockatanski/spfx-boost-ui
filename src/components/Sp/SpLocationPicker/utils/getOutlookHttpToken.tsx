import { ISPHttpClientOptions, SPHttpClient, SPHttpClientResponse } from '@microsoft/sp-http'

import { SpWebContext } from '@/services';

export const getOutlookHttpToken = async (context: SpWebContext) => {
    const requestHeaders: Headers = new Headers({
      'Content-type': 'application/json',
      'Cache-Control': 'no-cache'
    });

    const clientOptions: ISPHttpClientOptions = {
      body: `{"resource":"https://outlook.office365.com"}`,
      headers: requestHeaders
    }

    const tokenProvider = await context.aadTokenProviderFactory.getTokenProvider();

    const token = await tokenProvider.getToken(
      'https://outlook.office365.com'
    )

    // const response: SPHttpClientResponse = await context.spHttpClient.post(`${context.pageContext.web.absoluteUrl}/_api/SP.OAuth.Token/Acquire`, SPHttpClient.configurations.v1, clientOptions)
    // const PrimaryQueryResult: any = await response.json() // eslint-disable-line @typescript-eslint/no-explicit-any

    // return PrimaryQueryResult.access_token
    return ""
}