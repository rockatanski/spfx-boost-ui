import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { evaluate, isSafeFormatterUrl, SpFormatterContextValue, evalOperator, getObjectDisplayText } from '../src/components/Sp/SpFormatter/core';

const baseCtx = (extra: Partial<SpFormatterContextValue> = {}): SpFormatterContextValue => ({
  ctx: {},
  me: 'anna@contoso.com',
  currentWeb: 'https://contoso.sharepoint.com/sites/hr',
  ...extra,
});

describe('expressions', () => {
  it('evaluates if() with field references', () => {
    const ctx = baseCtx({ row: { Status: 'Done' } });
    expect(evaluate("=if([$Status] == 'Done', 'sp-field-severity--good', 'sp-field-severity--warning')", ctx)).toBe('sp-field-severity--good');
  });

  it('supports ternary, arithmetic and concat', () => {
    const ctx = baseCtx({ row: { Price: 10, Qty: 3 } });
    expect(evaluate('=[$Price] * [$Qty]', ctx)).toBe(30);
    expect(evaluate("=[$Qty] > 2 ? 'many' : 'few'", ctx)).toBe('many');
    expect(evaluate("=concat('Total: ', [$Price] * [$Qty], ' EUR')", ctx)).toBe('Total: 30 EUR');
    expect(evaluate('=-[$Price] + 4', ctx)).toBe(-6);
  });

  it('compares Yes/No columns with boolean operands', () => {
    const isValue = (Done: boolean, operand: boolean): any =>
      evaluate({ operator: '==', operands: ['[$Done]', operand] }, baseCtx({ row: { Done }, rowSchema: { Done: 'Boolean' } }));
    expect([isValue(true, true), isValue(false, false), isValue(true, false), isValue(false, true)]).toEqual([true, true, false, false]);
    expect(evaluate({ operator: '?', operands: [false, 'a', 'b'] }, baseCtx())).toBe('b');
  });

  it('reads a single lookup from an array', () => {
    const ctx = baseCtx({ row: { City: [{ lookupId: 7, lookupValue: 'Berlin' }], Empty: [] }, rowSchema: { City: 'Lookup', Empty: 'Lookup' } });
    expect(evaluate('=[$City.lookupValue] + [$City.lookupId]', ctx)).toBe('Berlin7');
    expect(evaluate("=[$Empty.lookupValue] == ''", ctx)).toBe(true);
  });

  it('treats empty values like SharePoint', () => {
    const ctx = baseCtx({ row: { Title: '' } });
    expect(evaluate("=[$Title] == ''", ctx)).toBe(true);
    expect(evaluate("=[$Missing] == ''", ctx)).toBe(true);
    expect(evaluate("=[$Missing] != ''", ctx)).toBe(false);
  });

  it('resolves @me, @currentField and [!Field.DisplayName]', () => {
    const ctx = baseCtx({
      row: { Owner: { email: 'anna@contoso.com', title: 'Anna' } },
      rowSchema: { Owner: 'User' },
      currentFieldName: 'Owner',
      fieldMetaData: { Owner: { DisplayName: 'Verantwortlich' } },
    });
    expect(evaluate("=if(@currentField.email == @me, 'mine', 'other')", ctx)).toBe('mine');
    expect(evaluate('[!Owner.DisplayName]', ctx)).toBe('Verantwortlich');
    expect(evaluate('[!Unknown.DisplayName]', ctx)).toBe('');
  });

  it('resolves @currentWeb', () => {
    const ctx = baseCtx();
    expect(evaluate('@currentWeb', ctx)).toBe('https://contoso.sharepoint.com/sites/hr');
    expect(evaluate("=@currentWeb + '/Lists/Tasks'", ctx)).toBe('https://contoso.sharepoint.com/sites/hr/Lists/Tasks');
  });

  it('supports the operator / operands syntax', () => {
    const ctx = baseCtx({ row: { A: 2 } });
    expect(evaluate({ operator: '?', operands: [{ operator: '>', operands: ['[$A]', 1] }, 'big', 'small'] }, ctx)).toBe('big');
  });

  it('compares dates as numbers and adds milliseconds to @now', () => {
    const now = new Date('2026-12-19T10:00:00Z');
    const ctx = baseCtx({ now, row: { Due: '2026-12-18T10:00:00Z' } });
    expect(evaluate('=[$Due] < @now', ctx)).toBe(true);
    expect(evaluate('=@now + 86400000', ctx)).toBe(now.getTime() + 86400000);
  });

  it('Date() converts a text, also in the operator syntax', () => {
    const ctx = baseCtx({ row: { Due: '' } });
    expect(evaluate("=getMonth(Date('12/26/1981'))", ctx)).toBe(11);
    expect(evaluate("=getDate(addDays(Date('11/14/2021'), 3))", ctx)).toBe(17);
    expect(evaluate({ operator: 'getYear', operands: [{ operator: 'Date()', operands: ['12/26/1981'] }] }, ctx)).toBe(1981);
    expect(evaluate('=getMonth(Date(2026, 3, 5))', ctx)).toBe(2);
    expect(evaluate('=toLocaleDateString(Date([$Due]))', ctx)).toBe('');
  });

  it('keeps number literals in operands', () => {
    const ctx = baseCtx({ row: { A: 5 }, rowSchema: { A: 'Number' } });
    expect(evaluate({ operator: '+', operands: ['[$A]', 1] }, ctx)).toBe(6);
    expect(evaluate({ operator: 'getDate', operands: [{ operator: 'addDays', operands: ['2026-03-05T12:00:00', 1] }] }, ctx)).toBe(6);
  });

  it('the first class of the formatter styles works (no BOM)', () => {
    const css = readFileSync(new URL('../src/components/Sp/SpFormatter/styles/sp-formatter.css', import.meta.url), 'utf8');
    expect(css).not.toContain('\uFEFF');
  });

  it('returns array values for multi-value fields (forEach / length)', () => {
    const ctx = baseCtx({ row: { Tags: ['a', 'b', 'c'] }, rowSchema: { Tags: 'MultiChoice' } });
    expect(evaluate('=length([$Tags])', ctx)).toBe(3);
    expect(evaluate("=join([$Tags], ', ')", ctx)).toBe('a, b, c');
  });

  it('formats Boolean displayValue with configurable strings', () => {
    const ctx = baseCtx({ row: { Active: true }, rowSchema: { Active: 'Boolean' }, strings: { yes: 'Ja', no: 'Nein' } });
    expect(evaluate('[$Active.displayValue]', ctx)).toBe('Ja');
  });

  it('does not throw on unknown functions', () => {
    expect(evaluate('=doesNotExist(1)', baseCtx())).toBe('');
  });

  it('toLocaleString() operator returns a value', () => {
    expect(evalOperator('toLocaleString()', ['2026-01-01T00:00:00Z'])).not.toBe('');
  });
});

describe('url safety', () => {
  it('blocks script urls and allows http(s) / relative', () => {
    expect(isSafeFormatterUrl('href', 'javascript:alert(1)')).toBe(false);
    expect(isSafeFormatterUrl('href', ' java\tscript:alert(1)')).toBe(false);
    expect(isSafeFormatterUrl('href', 'https://contoso.com')).toBe(true);
    expect(isSafeFormatterUrl('href', '/sites/hr/Lists/x')).toBe(true);
    expect(isSafeFormatterUrl('src', 'data:image/png;base64,AAA')).toBe(true);
    expect(isSafeFormatterUrl('src', 'data:image/svg+xml;base64,AAA')).toBe(false);
  });
});

describe('display text', () => {
  it('uses lookup / taxonomy / person labels', () => {
    expect(getObjectDisplayText([{ lookupValue: 'A' }, { Label: 'B' }, { title: 'C' }])).toBe('A, B, C');
  });
});
