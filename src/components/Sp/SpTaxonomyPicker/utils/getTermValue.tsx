import { SpTaxonomyType } from "@/utilities"

export const getTermValue = (values: SpTaxonomyType[] | SpTaxonomyType) => {

    if (Array.isArray(values)) {
        return values?.map(item => ({
            id: item.TermID,
            label: item.Label
        }))
    } else if (typeof values === 'object') {
        return [{
            id: values.TermID,
            label: values.Label
        }]
    }

    return []
}
