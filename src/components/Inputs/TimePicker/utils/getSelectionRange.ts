export const getSelectionRange = (viewIndex: number): [number, number] => {
    let range: [number, number]

    if (viewIndex === 0) {
        range = [0, 2]
    } else if (viewIndex === 1) {
        range = [3, 5]
    } else if (viewIndex === 2) {
        range = [6, 8]
    } else if (viewIndex === 3) {
        range = [9, 11]
    }

    return range
}