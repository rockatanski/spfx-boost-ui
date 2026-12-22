export type ItemCommentsInputProps = {
    disabled?: boolean;
}

export type InternalCommentControlType = {
    text: string;
    mentions: {
        email: string;
        name: string;
    }[];
}