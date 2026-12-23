import * as React from 'react'
import { getIntrinsicElementProps, mergeCallbacks, slot, tokens, useId, useMergedRefs } from '@fluentui/react-components'
import { useControllableState } from '@fluentui/react-utilities'
import { elementContains } from '@fluentui/react-portal'

import type { DOMEventRecord, EditorOptions, EditorPlugin, IEditor } from 'roosterjs-content-model-types'
import { Editor, createModelFromHtml, exportContent } from 'roosterjs-content-model-core'
import {
  TableEditPlugin,
  ShortcutPlugin,
  WatermarkPlugin,
  AutoFormatPlugin,
  PastePlugin,
  HyperlinkPlugin,
  MarkdownPlugin,
  ImageEditPlugin,
  EditPlugin,
} from 'roosterjs-content-model-plugins'

import { useOpenLink } from '@/services'

import { FluentEditorProps, FluentEditorState, FontSizeOption } from './FluentEditor.types'

const EMPTY_VALUES = ['<br>', '<div><br></div>']

const normalize = (html: string): string => (EMPTY_VALUES.indexOf(html) >= 0 ? '' : html)

function createEditor(div: HTMLDivElement, options: EditorOptions): IEditor {
  return new Editor(div, options)
}

/**
 * Create the state required to render FluentEditor.
 *
 * The returned state can be modified with hooks such as useFluentEditorStyles,
 * before being passed to the FluentEditor render.
 */
export const useFluentEditor = (props: FluentEditorProps, ref: React.Ref<HTMLDivElement>): FluentEditorState => {
  const {
    root: _root,
    editor: _editor,
    value: controlledValue,
    defaultValue,
    onChange,
    placeholder,
    disabled = false,
    readOnly = false,
    focusOnInit,
    ribbonInline = false,
    ribbonPosition = 'bottom',
    showRibbon = true,
    size = 'medium',
    className,
    style,
    ...rest
  } = props

  const [value, setValue] = useControllableState<string | undefined>({ state: controlledValue, defaultState: defaultValue, initialState: undefined })
  // last value that was exported from or written to the editor
  const lastValue = React.useRef<string | undefined>(value)

  const editor = React.useRef<IEditor | null>(null)

  // the editor is created once, so its plugins read the latest function from a ref
  const openLink = useOpenLink()
  const openLinkRef = React.useRef(openLink)
  openLinkRef.current = openLink
  const editorDiv = React.useRef<HTMLDivElement>(null)
  const ribbonRef = React.useRef<HTMLDivElement>(null)
  const [hasFocus, setHasFocus] = React.useState(false)
  const [ribbonOpen, setRibbonOpen] = React.useState(false)
  // re-render once the editor instance exists, so the ribbon can render
  const [, setReady] = React.useState(false)
  const id = useId('fluent-editor-', props.id)

  const handleChange = React.useCallback((ev: React.SyntheticEvent | Event | null = null) => {
    const current = editor.current
    if (!current || current.isDisposed()) return
    try {
      const next = normalize(exportContent(current))
      if (next !== normalize(lastValue.current ?? '')) {
        lastValue.current = next
        setValue(next)
        onChange?.(ev, { value: next })
      }
    } catch {
      // editor is being disposed
    }
  }, [onChange, setValue])

  // create the roosterjs editor once
  React.useEffect(() => {
    if (typeof document === 'undefined' || !editorDiv.current) return

    const plugins: EditorPlugin[] = [
      new EditPlugin({ handleTabKey: false, shouldHandleEnterKey: true }),
      new TableEditPlugin(),
      new ShortcutPlugin(),
      new WatermarkPlugin(placeholder || '', {
        fontSize: FontSizeOption[size],
        textColor: tokens.colorNeutralForeground3,
      }),
      new ImageEditPlugin(),
      new AutoFormatPlugin({ autoBullet: true, autoLink: true, autoNumbering: true, autoUnlink: true, autoHyphen: true }),
      new PastePlugin(),
      new HyperlinkPlugin(
        (url: string, anchor: HTMLAnchorElement) => {
          anchor.title = url
          return url.length > 2 ? url.substring(0, 2) + '...' : url
        },
        '_blank',
        (anchor: HTMLAnchorElement) => {
          openLinkRef.current(anchor.href)
          return true
        }
      ),
      new MarkdownPlugin({ bold: true, italic: true, strikethrough: true }),
    ]

    const instance = createEditor(editorDiv.current, {
      initialModel: createModelFromHtml(value || '<div></div>'),
      plugins,
      defaultSegmentFormat: {
        fontSize: FontSizeOption[size],
        fontFamily: 'Segoe UI',
        textColor: tokens.colorNeutralForeground1,
        backgroundColor: tokens.colorNeutralBackground1,
        fontWeight: tokens.fontWeightRegular,
        italic: false,
        underline: false,
        strikethrough: false,
        letterSpacing: 'normal',
        lineHeight: 'normal',
        superOrSubScriptSequence: 'normal',
      },
    })

    const domEvents: Record<string, DOMEventRecord> = {
      input: { pluginEventType: 'input', beforeDispatch: (ev: Event) => handleChangeRef.current(ev) },
    }
    instance.attachDomEvent(domEvents)
    instance.setDarkModeState(false)
    editor.current = instance
    setReady(true)

    if (focusOnInit) instance.focus()

    return () => {
      if (!instance.isDisposed()) instance.dispose()
      editor.current = null
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  // the dom event handler is attached once, so it reads the latest handleChange from a ref
  const handleChangeRef = React.useRef(handleChange)
  handleChangeRef.current = handleChange

  // write a new controlled value into the editor
  React.useEffect(() => {
    const current = editor.current
    if (!current || value === undefined || normalize(value) === normalize(lastValue.current ?? '')) return
    lastValue.current = value
    const model = createModelFromHtml(value)
    current.formatContentModel((m) => {
      m.blocks = model.blocks
      return true
    })
  }, [value])

  const onFocus = (_ev: React.FocusEvent<HTMLDivElement>) => {
    setHasFocus(true)
    setRibbonOpen(true)
  }

  const onBlur = (ev: React.FocusEvent<HTMLDivElement>) => {
    setHasFocus(false)
    handleChange(ev)
    // keep the popup ribbon open while focus moves into it
    setRibbonOpen(elementContains(ribbonRef.current, ev.relatedTarget as HTMLElement))
  }

  const onMouseUp = (_ev: React.MouseEvent<HTMLDivElement>) => setRibbonOpen(true)

  const editorSlot = slot.always(props.editor, {
    defaultProps: {
      id,
      tabIndex: 0,
      role: 'textbox',
      'aria-multiline': true,
      'aria-disabled': disabled || undefined,
      'aria-readonly': readOnly || undefined,
      contentEditable: !disabled && !readOnly,
      suppressContentEditableWarning: true,
      ...rest,
    } as React.HTMLAttributes<HTMLDivElement>,
    elementType: 'div',
  })
  // roosterjs maps colors in dark mode through these variables
  editorSlot.style = {
    '--darkColor__ffffff': tokens.colorNeutralBackground1,
    '--darkColor__000000': tokens.colorNeutralForeground1,
    ...editorSlot.style,
  } as React.CSSProperties
  editorSlot.ref = useMergedRefs(editorSlot.ref, editorDiv, ref)
  editorSlot.onFocus = mergeCallbacks(onFocus, editorSlot.onFocus)
  editorSlot.onBlur = mergeCallbacks(onBlur, editorSlot.onBlur)
  editorSlot.onMouseUp = mergeCallbacks(onMouseUp, editorSlot.onMouseUp)

  const invalid = editorSlot['aria-invalid'] === true || editorSlot['aria-invalid'] === 'true'

  return {
    components: { root: 'div', editor: 'div' },
    root: slot.always(getIntrinsicElementProps('div', { className, style, ...(props.root as React.HTMLAttributes<HTMLDivElement>) }), { elementType: 'div' }),
    editor: editorSlot,
    editorInstance: editor,
    editorElementRef: editorDiv,
    value,
    handleChange,
    hasFocus,
    invalid,
    showRibbon: showRibbon && !disabled && !readOnly,
    ribbonInline,
    ribbonPosition,
    size,
    ribbonOpen,
    setRibbonOpen,
    ribbonRef,
  }
}
