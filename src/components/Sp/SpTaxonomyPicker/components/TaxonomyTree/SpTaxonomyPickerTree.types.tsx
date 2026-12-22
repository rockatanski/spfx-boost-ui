import { SpTaxonomyPickerProps, SpTaxonomyPickerTreeState } from '../SpTaxonomyPicker/SpTaxonomyPicker.types'

export type SpTaxonomyPickerTreeProps = Pick<SpTaxonomyPickerProps, 'language'> & {
    state: SpTaxonomyPickerTreeState,
}