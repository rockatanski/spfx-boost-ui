export type SpMultiUserType = SpUserType[]

export interface SpUserType {
    department: string;
    email?: string;
    id: string;
    jobTitle: string;
    picture: string;
    sip?: string;
    title: string;
}

export interface SpLookupType {
    lookupId: number; 
    lookupValue: string | number;
}

export type SpTaxonomyType = {
    Label: string;
    TermID: string;
}

/** Value of a SharePoint Hyperlink or Picture column */
export type SpUrlType = {
    Url: string;
    Description?: string;
}
