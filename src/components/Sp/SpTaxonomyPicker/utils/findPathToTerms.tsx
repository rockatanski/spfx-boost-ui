
import { TermInfo } from '../components/SpTaxonomyPicker/SpTaxonomyPicker.types'

export const findPathToTerms = (terms: TermInfo[], termIds: string[], isParent: boolean = true): string[] => {
    let path: string[] = []

    if (!termIds?.length) {
        return path
    }

    for (const term of terms) {
        if (termIds.includes(term.id) && !isParent) {
            path.push(term.id)
        }

        if (term.children?.length) {
            const newPath = findPathToTerms(term.children, termIds, false)

            if (newPath.length) {
                path = path.includes(term.id) ? [...path, ...newPath] : [...path, term.id, ...newPath]
            }
        }
    }

    return path
}