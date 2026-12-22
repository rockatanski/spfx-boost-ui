import { AiError } from './types';

/** Reads one JSON value from a model answer (tolerates ```json fences and text around it) */
export const parseAiJson = <T = unknown>(text: string): T => {
  const fenced = text.match(/```(?:json)?\s*([\s\S]*?)```/i);
  const candidate = (fenced ? fenced[1] : text).trim();
  try {
    return JSON.parse(candidate) as T;
  } catch {
    const start = candidate.search(/[[{]/);
    const end = Math.max(candidate.lastIndexOf('}'), candidate.lastIndexOf(']'));
    if (start >= 0 && end > start) {
      try { return JSON.parse(candidate.slice(start, end + 1)) as T; } catch { /* fall through */ }
    }
    throw new AiError('The answer is not valid JSON', 'invalid-json');
  }
};
