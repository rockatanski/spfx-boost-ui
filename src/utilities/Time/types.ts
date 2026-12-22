export type TimeValues = {
    hours: number;
    minutes: number;
    seconds: number;
}

export type TimeValues12Hours = TimeValues & {
    ampm?: string;
}