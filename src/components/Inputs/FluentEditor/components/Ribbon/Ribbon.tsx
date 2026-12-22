import * as React from "react";
import { Divider, Toolbar, ToggleButton, Tooltip, Button } from "@fluentui/react-components"

import type { ContentModelFormatState } from 'roosterjs-content-model-types'

import {
    toggleBold,
    toggleItalic,
    toggleUnderline,
    toggleStrikethrough,
    toggleCode,
    toggleNumbering,
    toggleBullet,
    toggleBlockQuote,
    clearFormat,
    setIndentation,
    toggleSuperscript,
    toggleSubscript,
} from 'roosterjs-content-model-api'

import {
    TextBoldRegular,
    TextItalicRegular,
    TextUnderlineRegular,
    TextStrikethroughRegular,
    ClearFormattingRegular,
    TextNumberListLtrRegular,
    TextBulletListRegular,
    TextQuoteRegular,
    ArrowUndoRegular,
    ArrowRedoRegular,
    TextSubscriptRegular,
    TextSuperscriptRegular,
    CodeRegular,
    TextIndentIncreaseRegular,
    TextIndentDecreaseRegular
} from "@fluentui/react-icons"

import { 
    ChooseFontColor, 
    ChooseHighlightColor, 
    HeadingLevel, 
    InsertImageButton, 
    InsertLinkButton, 
    InsertTableButton, 
    SetFontSizeFormatter, 
    TextAlign, 
    TextCapitalization 
} from "../EditorButtons"

import { useFormatState } from "./useFormatState"
import { createModelFromHtml, exportContent, redo, undo } from "roosterjs-content-model-core"
import { AiTextMenu } from "../../../../../ai/AiTextMenu"
import { useRibbonStyle } from "./useRibbonStyle.styles";
import { FluentEditorRibbonProps } from "./Ribbon.types";
import { IconButtonProps } from "../EditorButtons/IconButtons.types";
import boostUiStrings from 'BoostUiStrings'

export const RibbonIconSize: IconButtonProps['size']  = 'small';
const TOOLTIP_DELAY = 1000;

export const FluentEditorRibbon = React.forwardRef<HTMLDivElement, FluentEditorRibbonProps>((props, ref) => {
    const { editor, value, handleChange } = props;

    const formatState: ContentModelFormatState = useFormatState(editor!, value!)
    
    const {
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
        textColor,
        backgroundColor,
        textAlign,
        headingLevel,
        imageFormat,
        canUndo,
        canRedo,
        canUnlink
    } = formatState

    const classes = useRibbonStyle()
    
    return (
        <div ref={ref} style={{ display: "flex", alignContent: "center", flexWrap: "wrap" }}>
            <Toolbar
                aria-label={boostUiStrings.FluentEditor.toolbar}
                className={classes.toolbar}
            >
                <Tooltip content={boostUiStrings.FluentEditor.bold + ' (Ctrl+B)'} relationship='label' showDelay={TOOLTIP_DELAY}>
                    <ToggleButton
                        aria-label={boostUiStrings.FluentEditor.bold}
                        appearance="subtle"
                        icon={<TextBoldRegular />}
                        checked={isBold}
                        onClick={() => {
                            toggleBold(editor!);
                            handleChange?.();
                        }}
                        size={RibbonIconSize}
                   />
                </Tooltip>
                <Tooltip content={boostUiStrings.FluentEditor.italic + ' (Ctrl+I)'} relationship='label' showDelay={TOOLTIP_DELAY}>
                    <ToggleButton
                        aria-label={boostUiStrings.FluentEditor.italic}
                        appearance="subtle"
                        icon={<TextItalicRegular />}
                        checked={isItalic}
                        onClick={() => {
                            toggleItalic(editor!);
                            handleChange?.();
                        }}
                        size={RibbonIconSize}
                   />
                </Tooltip>
                <Tooltip content={boostUiStrings.FluentEditor.underline + ' (Ctrl+U)'} relationship='label' showDelay={TOOLTIP_DELAY}>
                    <ToggleButton
                        aria-label={boostUiStrings.FluentEditor.underline}
                        appearance="subtle"
                        icon={<TextUnderlineRegular />}
                        checked={isUnderline}
                        onClick={() => {
                            toggleUnderline(editor!);
                            handleChange?.();
                        }}
                        size={RibbonIconSize}
                   />
                </Tooltip>
                <Tooltip content={boostUiStrings.FluentEditor.strikethrough} relationship='label' showDelay={TOOLTIP_DELAY}>
                    <ToggleButton
                        aria-label={boostUiStrings.FluentEditor.strikethrough}
                        appearance="subtle"
                        icon={<TextStrikethroughRegular />}
                        checked={isStrikeThrough}
                        onClick={() => {
                            toggleStrikethrough(editor!);
                            handleChange?.();
                        }}
                        size={RibbonIconSize}
                   />
                </Tooltip>

                <SetFontSizeFormatter 
                    editor={editor!} 
                    handleChange={handleChange} 
                    fontSize={fontSize || "14"}
                    size={RibbonIconSize}
                    tooltipShowDelay={TOOLTIP_DELAY}
               />

                <div><Divider vertical className={classes.divider} /></div>

                {/* font color */}
                <ChooseFontColor 
                    editor={editor!} 
                    handleChange={handleChange} 
                    fontColor={textColor || "#000000"}
                    size={RibbonIconSize}
                    tooltipShowDelay={TOOLTIP_DELAY}
                />

                {/* highlight color */}
                <ChooseHighlightColor 
                    editor={editor!} 
                    handleChange={handleChange} 
                    backgroundColor={backgroundColor || "#FFFFFF"} 
                    size={RibbonIconSize}
                    tooltipShowDelay={TOOLTIP_DELAY}
               />

                {/* text align */}
                <TextAlign 
                    editor={editor!} 
                    handleChange={handleChange} 
                    textAlign={textAlign}
                    size={RibbonIconSize}
                    tooltipShowDelay={TOOLTIP_DELAY}
               />

                <TextCapitalization 
                    editor={editor!} 
                    handleChange={handleChange}
                    size={RibbonIconSize}
                    tooltipShowDelay={TOOLTIP_DELAY}
               />

                <HeadingLevel 
                    editor={editor!} 
                    handleChange={handleChange} 
                    headingLevel={headingLevel as any} 
                    size={RibbonIconSize}
                    tooltipShowDelay={TOOLTIP_DELAY}
               />

                <div><Divider vertical className={classes.divider} /></div>

                <Tooltip content={boostUiStrings.FluentEditor.increaseIndent} relationship='label' showDelay={TOOLTIP_DELAY}>
                    <ToggleButton
                        aria-label={boostUiStrings.FluentEditor.increaseIndent}
                        appearance="subtle"
                        icon={<TextIndentIncreaseRegular />}
                        onClick={() => {
                            setIndentation(editor!, "indent")
                            handleChange?.()
                        }}
                        size={RibbonIconSize}
                   />
                </Tooltip>
                <Tooltip content={boostUiStrings.FluentEditor.decreaseIndent} relationship='label' showDelay={TOOLTIP_DELAY}>
                    <ToggleButton
                        aria-label={boostUiStrings.FluentEditor.decreaseIndent}
                        appearance="subtle"
                        icon={<TextIndentDecreaseRegular />}
                        onClick={() => {
                            setIndentation(editor!, "outdent");
                            handleChange?.();
                        }}
                        size={RibbonIconSize}
                   />
                </Tooltip>

                <Tooltip content={boostUiStrings.FluentEditor.numberList} relationship='label' showDelay={TOOLTIP_DELAY}>
                    <ToggleButton
                        aria-label={boostUiStrings.FluentEditor.numberList}
                        appearance="subtle"
                        icon={<TextNumberListLtrRegular />}
                        checked={isNumbering}
                        onClick={() => {
                            toggleNumbering(editor!);
                            handleChange?.();
                        }}
                        size={RibbonIconSize}
                   />
                </Tooltip>

                <Tooltip content={boostUiStrings.FluentEditor.bulletList} relationship='label' showDelay={TOOLTIP_DELAY}>
                    <ToggleButton
                        aria-label={boostUiStrings.FluentEditor.bulletList}
                        appearance="subtle"
                        icon={<TextBulletListRegular />}
                        checked={isBullet}
                        onClick={() => {
                            toggleBullet(editor!);
                            handleChange?.();
                        }}
                        size={RibbonIconSize}
                   />
                </Tooltip>

                <Tooltip content={boostUiStrings.FluentEditor.superscript} relationship='label' showDelay={TOOLTIP_DELAY}>
                    <ToggleButton
                        aria-label={boostUiStrings.FluentEditor.superscript}
                        appearance="subtle"
                        icon={<TextSuperscriptRegular />}
                        checked={isSuperscript}
                        onClick={() => {
                            toggleSuperscript(editor!);
                            handleChange?.();
                        }}
                        size={RibbonIconSize}
                   />
                </Tooltip>

                <Tooltip content={boostUiStrings.FluentEditor.subscript} relationship='label' showDelay={TOOLTIP_DELAY}>
                    <ToggleButton
                        aria-label={boostUiStrings.FluentEditor.subscript}
                        appearance="subtle"
                        icon={<TextSubscriptRegular />}
                        checked={isSubscript}
                        onClick={() => {
                            toggleSubscript(editor!);
                            handleChange?.();
                        }}
                        size={RibbonIconSize}
                   />
                </Tooltip>

                <div><Divider vertical className={classes.divider} /></div>

                {/* insert image */}
                <InsertImageButton
                    editor={editor!} 
                    handleChange={handleChange} 
                    imageFormat={imageFormat} 
                    size={RibbonIconSize}
                    tooltipShowDelay={TOOLTIP_DELAY}
               /> 

                {/* insert link */}
                <InsertLinkButton 
                    editor={editor!} 
                    handleChange={handleChange} 
                    canUnlink={canUnlink} 
                    size={RibbonIconSize}
                    tooltipShowDelay={TOOLTIP_DELAY}
               />

                <Tooltip content={boostUiStrings.FluentEditor.blockQuote} relationship='label' showDelay={TOOLTIP_DELAY}>
                    <ToggleButton
                        aria-label={boostUiStrings.FluentEditor.blockQuote}
                        appearance="subtle"
                        icon={<TextQuoteRegular />}
                        checked={isBlockQuote}
                        onClick={() => {
                            toggleBlockQuote(editor!);
                            handleChange?.();
                        }}
                        size={RibbonIconSize}
                   />
                </Tooltip>

                {/* insert table */}
                <InsertTableButton 
                    editor={editor!} 
                    handleChange={handleChange} 
                    size={RibbonIconSize}
               />

                <Tooltip content={boostUiStrings.FluentEditor.codeBlock} relationship='label' showDelay={TOOLTIP_DELAY}>
                    <ToggleButton
                        aria-label={boostUiStrings.FluentEditor.codeBlock}
                        appearance="subtle"
                        icon={<CodeRegular />}
                        checked={isCodeBlock}
                        onClick={() => {
                            toggleCode(editor!);
                            handleChange?.();
                        }}
                        size={RibbonIconSize}
                   />
                </Tooltip>

                <Tooltip content={boostUiStrings.FluentEditor.clearFormat} relationship='label' showDelay={TOOLTIP_DELAY}>
                    <Button
                        aria-label={boostUiStrings.FluentEditor.clearFormat}
                        appearance="subtle"
                        icon={<ClearFormattingRegular />}
                        onClick={() => {
                            clearFormat(editor!);
                            handleChange?.();
                        }}
                        size={RibbonIconSize}
                   />
                </Tooltip>

                <div><Divider vertical className={classes.divider} /></div>
                
                <Tooltip content={boostUiStrings.FluentEditor.undo} relationship='label' showDelay={TOOLTIP_DELAY}>
                    <Button
                        aria-label={boostUiStrings.FluentEditor.undo}
                        appearance="subtle"
                        icon={<ArrowUndoRegular />}
                        disabled={!canUndo}
                        onClick={async () => {
                           undo(editor!);
                        }}
                        size={RibbonIconSize}
                   />
                </Tooltip>
                <Tooltip content={boostUiStrings.FluentEditor.redo} relationship='label' showDelay={TOOLTIP_DELAY}>
                    <Button
                        aria-label={boostUiStrings.FluentEditor.redo}
                        appearance="subtle"
                        icon={<ArrowRedoRegular />}
                        disabled={!canRedo}
                        onClick={() => {
                            redo(editor!);
                        }}
                        size={RibbonIconSize}
                   />
                </Tooltip>

                {/* AI text actions: only shown inside an AiProvider */}
                <AiTextMenu
                    html
                    text={() => (editor && !editor.isDisposed() ? exportContent(editor) : value ?? '')}
                    onResult={(html) => {
                        if (!editor || editor.isDisposed()) return;
                        const model = createModelFromHtml(html);
                        editor.formatContentModel((current) => {
                            current.blocks = model.blocks;
                            return true;
                        });
                        handleChange?.();
                    }}
                    size={RibbonIconSize}
                />

                {/* <DocPopover /> */}
                
            </Toolbar>

        </div>
    )
})