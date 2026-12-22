import { TermInfo } from '../components/SpTaxonomyPicker/SpTaxonomyPicker.types'

export const getTermLabel = (term: TermInfo, languageTag: string) => {

    const label = term.labels?.find(item => item.languageTag === languageTag)?.name || term.labels?.find(item => item.isDefault)?.name
    
    return label
}