import { IEditor } from 'roosterjs-content-model-types';

/**
 * Insert a token (e.g. "{{UserName}}") as a text segment at the current cursor position
 * using RoosterJS Content Model APIs. If there is a selection, it will be replaced.
 *
 * The token is inserted as a plain text segment so it can later be detected and transformed.
 * Optionally a format can be provided overriding the current pending format.
 *
 * @param editor The ContentModelEditor instance
 * @param token The token string to insert (raw, without additional quoting)
 * @param format Optional segment format overrides
 * @returns true if model changed
 */
export function insertToken(editor: IEditor, token: string): boolean {
	if (!editor || editor.isDisposed?.() || !token) return false;
	const displayToken = token.startsWith('{{') && token.endsWith('}}') ? token : `{{${token}}}`;

	try {
		const selection: any = editor.getDOMSelection?.();
		if (selection?.type === 'range' && selection.range) {
			const range: Range = selection.range;
			range.deleteContents();
			const textNode = document.createTextNode(displayToken);
			range.insertNode(textNode);
			// Move cursor after inserted token
			range.setStartAfter(textNode);
			range.collapse(true);
			const sel = window.getSelection();
			if (sel) {
				sel.removeAllRanges();
				sel.addRange(range);
			}
		} else if (selection?.type === 'image') {
			// Fallback: append after image
			const img: HTMLElement = selection.image;
			const textNode = document.createTextNode(displayToken);
			img.parentElement?.insertBefore(textNode, img.nextSibling);
		}
		return true;
	} catch (_e) {
		return false;
	}
}

/**
 * Convenience wrapper to insert multiple tokens separated by spaces.
 */
function insertRawText(editor: IEditor, text: string): boolean {
	if (!text) return false;
	try {
		const selection: any = editor.getDOMSelection?.();
		if (selection?.type === 'range' && selection.range) {
			const range: Range = selection.range;
			const textNode = document.createTextNode(text);
			range.insertNode(textNode);
			range.setStartAfter(textNode);
			range.collapse(true);
			const sel = window.getSelection();
			if (sel) {
				sel.removeAllRanges();
				sel.addRange(range);
			}
			return true;
		}
		return false;
	} catch (_e) {
		return false;
	}
}

export function insertTokens(editor: IEditor, tokens: string[]): boolean {
	let changed = false;
	tokens.forEach((t, idx) => {
		if (idx > 0) {
			insertRawText(editor, ' ');
		}
		changed = insertToken(editor, t) || changed;
	});
	return changed;
}

/**
 * Detect if a text segment represents a token in the {{name}} format.
 */
export function isTokenSegment(text: string): boolean {
	return /^\{\{.+?\}\}$/.test(text);
}

