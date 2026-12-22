import type { AiClient } from '../../src/ai/types';

/** Deterministic stand-in for a model, so the stories and the docs screenshots work without an API key */

const statusPill = {
  elmType: 'div',
  style: { display: 'inline-flex', 'align-items': 'center', gap: '6px', padding: '2px 10px', 'border-radius': '12px' },
  attributes: { class: "=if(@currentField == 'Done', 'sp-css-backgroundColor-BgMintGreen', if([$DueDate] < @now, 'sp-css-backgroundColor-BgCoral', 'sp-css-backgroundColor-BgGold'))" },
  children: [
    { elmType: 'span', attributes: { iconName: "=if(@currentField == 'Done', 'CheckMark', if([$DueDate] < @now, 'Warning', 'Clock'))" } },
    { elmType: 'span', txtContent: "=@currentField + if(@currentField != 'Done' && [$DueDate] < @now, ' (overdue)', '')" },
  ],
};

const dataBar = {
  elmType: 'div',
  style: { width: '160px', height: '20px', 'background-color': '#edebe9', 'border-radius': '4px', position: 'relative' },
  children: [
    { elmType: 'div', style: { width: "=@currentField + '%'", height: '100%', 'border-radius': '4px', 'background-color': "=if(@currentField >= 100, '#107c10', '#0f6cbd')" } },
    { elmType: 'span', txtContent: "=@currentField + ' %'", style: { position: 'absolute', left: '8px', top: '1px', color: "=if(@currentField > 30, 'white', 'black')", 'font-size': '12px' } },
  ],
};

const translations: Record<string, Record<string, string>> = {
  de: { 'Kick-off': 'Auftakt', 'on Monday.': 'am Montag.', Agenda: 'Tagesordnung', Budget: 'Budget' },
  pl: { 'Kick-off': 'Spotkanie otwierające', 'on Monday.': 'w poniedziałek.', Agenda: 'Agenda', Budget: 'Budżet' },
};

const rewrite = (system: string, content: string): string => {
  const text = content.replace(/^[\s\S]*?<text>\n?/, '').replace(/\n?<\/text>\s*$/, '');
  const lang = system.match(/Translate into the language "(\w+)"/)?.[1];
  if (lang) return Object.entries(translations[lang] ?? {}).reduce((t, [from, to]) => t.split(from).join(to), text);
  if (content.startsWith('Make it about half')) return text.replace(/<ul>[\s\S]*<\/ul>/, '');
  if (content.startsWith('Summarize')) return '<p>Kick-off meeting on Monday covering agenda and budget.</p>';
  if (content.startsWith('Rewrite it in a formal')) return text.replace('Kick-off', 'Project kick-off meeting').replace('on Monday.', 'is scheduled for Monday.');
  return text.replace('Kick-off', 'Project kick-off').replace('<li>Agenda</li>', '<li>Agenda and goals</li>');
};

export const mockAiClient: AiClient = {
  complete: async (request) => {
    await new Promise((r) => setTimeout(r, 400));
    const content = request.messages[request.messages.length - 1]?.content ?? '';
    if (request.json) return { text: JSON.stringify(/bar|percent|%/i.test(content.split('Request:').pop() ?? '') ? dataBar : statusPill) };
    return { text: rewrite(request.system ?? '', content) };
  },
};
