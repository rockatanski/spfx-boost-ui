export type AnyObject = {
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    [key: string]: any;
}

export type AnyObjectWithId = {
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    [key: string]: any;
} & {
    id: string;
}