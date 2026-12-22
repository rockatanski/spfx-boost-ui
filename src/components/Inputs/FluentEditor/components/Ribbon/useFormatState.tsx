import * as React from "react";
import { getFormatState } from "roosterjs-content-model-api";
import { ContentModelFormatState, IEditor } from "roosterjs-content-model-types";

export function useFormatState(editor: IEditor, value: string): ContentModelFormatState {
    const [selectionVersion, setSelectionVersion] = React.useState(0);

    // Listen to selection changes in the editor's DOM
    React.useEffect(() => {
        if (!editor) return;

        const handleSelectionChange = () => {
            setSelectionVersion(v => v + 1);
        };

        // Listen to native selection changes
        document.addEventListener('selectionchange', handleSelectionChange);
        
        return () => {
            document.removeEventListener('selectionchange', handleSelectionChange);
        };
    }, [editor]);

    const {
        isBold = false,
        isItalic = false,
        isUnderline = false,
        isStrikeThrough = false,
        isSubscript = false,
        isSuperscript = false,
        isNumbering = false,
        isBullet = false,
        isBlockQuote = false,
        isCodeBlock = false,
        fontSize = "12pt",
        fontName = "",
        textColor = "rgb(0, 0, 0)",
        backgroundColor = "rgb(255, 255, 255)",
        textAlign = "start",
        headingLevel = 0,
        imageFormat = {},
        canUndo = false,
        canRedo = false,
        canUnlink = false,
    }: ContentModelFormatState = React.useMemo(() => {

            return editor ? getFormatState(editor) : {}
        },
        [value, editor, selectionVersion]
    )

    return {
        isBold,
        isItalic,
        isUnderline,
        isStrikeThrough,
        isSubscript,
        isSuperscript,
        isNumbering,
        isBullet,
        isBlockQuote,
        isCodeBlock,
        fontSize,
        fontName,
        textColor,
        backgroundColor,
        textAlign,
        headingLevel,
        imageFormat,
        canRedo,
        canUndo,
        canUnlink,
    }

}