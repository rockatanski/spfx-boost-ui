import { getSelectionRange } from "./getSelectionRange"

export const getValueFromText = (text: string, viewIndex: number) => {

    const range = getSelectionRange(viewIndex)

    return text.slice(...range)
}