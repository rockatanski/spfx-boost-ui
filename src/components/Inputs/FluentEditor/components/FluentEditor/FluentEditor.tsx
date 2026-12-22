/** @jsxRuntime automatic */
/** @jsxImportSource @fluentui/react-jsx-runtime */
import * as React from 'react'
import { assertSlots } from '@fluentui/react-utilities'
import type { ForwardRefComponent } from '@fluentui/react-utilities'
import { Popover, PopoverSurface, PositioningImperativeRef } from '@fluentui/react-components'
import type { IEditor } from 'roosterjs-content-model-types'

import { FluentEditorRibbon } from '../Ribbon/Ribbon'
import { EditorContextProvider } from '../../context/EditorContext'

import type { FluentEditorProps, FluentEditorSlots } from './FluentEditor.types'
import { useFluentEditor } from './useFluentEditor'
import { useFluentEditorInnerStyles, useFluentEditorStyles } from './useFluentEditorStyles.styles'

/**
 * Rich text editor (roosterjs) in Fluent UI v9 style. The value is HTML.
 */
export const FluentEditor: ForwardRefComponent<FluentEditorProps> = React.forwardRef((props, ref) => {
  const state = useFluentEditor(props, ref as React.Ref<HTMLDivElement>)
  useFluentEditorStyles(state)
  const inner = useFluentEditorInnerStyles()
  assertSlots<FluentEditorSlots>(state)

  const { editorInstance, value, handleChange, showRibbon, ribbonInline, ribbonPosition, ribbonOpen, setRibbonOpen, ribbonRef } = state

  // the popup ribbon is positioned under the editor area
  const positioningRef = React.useRef<PositioningImperativeRef>(null)
  React.useEffect(() => {
    if (state.editorElementRef.current) positioningRef.current?.setTarget(state.editorElementRef.current)
  })

  const onRibbonChange = () => handleChange(null)
  const instance = editorInstance.current as IEditor | null

  const inlineRibbon = (position: 'top' | 'bottom') =>
    !!instance && showRibbon && ribbonInline && ribbonPosition === position && (
      <div className={inner[position]}>
        <FluentEditorRibbon editor={instance} value={value} handleChange={onRibbonChange} />
      </div>
    )

  return (
    <EditorContextProvider editor={instance ?? undefined}>
      <state.root>
        {inlineRibbon('top')}
        <state.editor />
        {!!instance && showRibbon && !ribbonInline && (
          <Popover
            open={ribbonOpen}
            onOpenChange={(ev) => {
              if (ev.type === 'wheel') setRibbonOpen(false)
            }}
            positioning={{ positioningRef, offset: { mainAxis: 6, crossAxis: 0 }, matchTargetSize: 'width' }}
            closeOnScroll
            unstable_disableAutoFocus
          >
            <PopoverSurface className={inner.popupSurface}>
              <FluentEditorRibbon ref={ribbonRef} editor={instance} value={value} handleChange={onRibbonChange} />
            </PopoverSurface>
          </Popover>
        )}
        {inlineRibbon('bottom')}
      </state.root>
    </EditorContextProvider>
  )
})

FluentEditor.displayName = 'FluentEditor'
