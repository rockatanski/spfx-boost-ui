import { describe, expect, it } from 'vitest';

import { getTermValue } from '../src/components/Sp/SpTaxonomyPicker/utils/getTermValue';

describe('getTermValue', () => {
  it('returns no terms for an empty field', () => {
    expect(getTermValue(null)).toEqual([]);
    expect(getTermValue(undefined)).toEqual([]);
  });

  it('converts one term and a list of terms', () => {
    const term: any = { TermID: '1', Label: 'A' };
    expect(getTermValue(term)).toEqual([{ id: '1', label: 'A' }]);
    expect(getTermValue([term])).toEqual([{ id: '1', label: 'A' }]);
  });
});
