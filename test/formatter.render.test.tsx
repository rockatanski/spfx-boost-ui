import * as React from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { describe, expect, it } from 'vitest';

import { SpFormatterProvider } from '../src/components/Sp/SpFormatter/components/SpFormatterProvider';
import { SpFormatterRenderField } from '../src/components/Sp/SpFormatter/components/SpFormatterRenderField';

const render = (fieldCf: any, row: Record<string, any>, extra: Record<string, any> = {}) =>
  renderToStaticMarkup(
    <SpFormatterProvider me="anna@contoso.com" rowSchema={{ Status: 'Choice', Tags: 'MultiChoice' }} {...extra}>
      <SpFormatterRenderField fieldCf={fieldCf} row={row} currentFieldName="Status" />
    </SpFormatterProvider>
  );

describe('SpFormatterRenderField', () => {
  it('renders a status column like the Microsoft sample', () => {
    const cf = {
      elmType: 'div',
      attributes: { class: "=if(@currentField == 'Done', 'sp-field-severity--good', 'sp-field-severity--warning')" },
      children: [
        { elmType: 'span', attributes: { iconName: "=if(@currentField == 'Done', 'CheckMark', 'Error')" } },
        { elmType: 'span', txtContent: '@currentField' },
      ],
    };
    const html = render(cf, { Status: 'Done' });
    expect(html).toContain('sp-field-severity--good');
    expect(html).toContain('ms-Icon ms-Icon--CheckMark');
    expect(html).toContain('>Done</span>');
  });

  it('renders forEach loops', () => {
    const cf = { elmType: 'div', children: [{ forEach: 'tag in [$Tags]', elmType: 'span', txtContent: '[$tag]' }] };
    const html = render(cf, { Tags: ['a', 'b'] });
    expect(html).toContain('<span>a</span><span>b</span>');
  });

  it('blocks unsafe links and drops invalid elements', () => {
    const cf = { elmType: 'div', children: [
      { elmType: 'a', attributes: { href: 'javascript:alert(1)' }, txtContent: 'x' },
      { elmType: 'script', txtContent: 'alert(1)' },
    ] };
    const html = render(cf, { Status: 'x' });
    expect(html).not.toContain('javascript:');
    expect(html).not.toContain('<script');
  });

  it('applies styles and custom icon resolver', () => {
    const cf = { elmType: 'span', style: { color: "=if(@currentField == 'Late', '#a4262c', '')" }, attributes: { iconName: 'Warning' } };
    const html = render(cf, { Status: 'Late' }, { getIconClassName: (n: string) => `my-icon-${n}` });
    expect(html).toContain('color:#a4262c');
    expect(html).toContain('my-icon-Warning');
  });
});
