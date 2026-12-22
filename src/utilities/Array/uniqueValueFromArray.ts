export function uniqueValueFromArray<T = unknown>(array: T[], getKey?: (item: T) => string | number): T[] {
    if (getKey) {
        const uniqueKeys = new Set<string | number>();

        return array.filter(item => {

            const key = getKey(item);
            if (uniqueKeys.has(key)) {
                return false;
            }
            uniqueKeys.add(key);

            return true
        })
    } else {
        return [...new Set(array)];
    }
}