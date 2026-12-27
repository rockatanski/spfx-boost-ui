import * as React from 'react';
import { getIconClassName, registerIcons } from '@fluentui/style-utilities';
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

  it('returns the position with loopIndex, also in nested loops', () => {
    const cf = { elmType: 'div', children: [{
      forEach: 'tag in [$Tags]', elmType: 'p', children: [
        { elmType: 'span', txtContent: "=loopIndex('tag') + 1 + '. ' + [$tag]" },
        { forEach: 'other in [$Tags]', elmType: 'a', txtContent: "=loopIndex('tag') + '-' + loopIndex('other')" },
      ],
    }] };
    const html = render(cf, { Tags: ['a', 'b'] });
    expect(html).toContain('<span>1. a</span><a>0-0</a><a>0-1</a>');
    expect(html).toContain('<span>2. b</span><a>1-0</a><a>1-1</a>');
  });

  it('shows the text of an object in the current field', () => {
    const html = render({ elmType: 'span', txtContent: '@currentField' }, { Status: [{ id: 1, title: 'Anna', email: 'a@x' }] });
    expect(html).toContain('Anna');
  });

  it('accepts a single value for appendTo and removeFrom', () => {
    const cf = { elmType: 'span', txtContent: "=join(appendTo([$Status], 'b'), ',') + '|' + length(removeFrom([$Status], 'a'))" };
    expect(render(cf, { Status: 'a' })).toContain('a,b|0');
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

  it('uses the icon font registered on the page', () => {
    registerIcons({ fontFace: { fontFamily: 'TestIcons' }, icons: { TestFlag: 'F' } });
    const html = render({ elmType: 'span', attributes: { iconName: 'TestFlag' } }, {});
    expect(getIconClassName('TestFlag')).not.toBe('');
    expect(html).toContain(`ms-Icon ms-Icon--TestFlag ${getIconClassName('TestFlag')}`);
  });

  it('applies styles and custom icon resolver', () => {
    const cf = { elmType: 'span', style: { color: "=if(@currentField == 'Late', '#a4262c', '')" }, attributes: { iconName: 'Warning' } };
    const html = render(cf, { Status: 'Late' }, { getIconClassName: (n: string) => `my-icon-${n}` });
    expect(html).toContain('color:#a4262c');
    expect(html).toContain('my-icon-Warning');
  });
});
