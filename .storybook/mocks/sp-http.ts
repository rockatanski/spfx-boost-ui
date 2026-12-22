/** Storybook stand-in for @microsoft/sp-http: only the static members the components read */
const configurations = { v1: {} };
export class SPHttpClient { static configurations = configurations; }
export class AadHttpClient { static configurations = configurations; }
export class HttpClient { static configurations = configurations; }
export class MSGraphClientV3 {}
export type ISPHttpClientOptions = RequestInit;
export type SPHttpClientResponse = Response;
export type HttpClientResponse = Response;
