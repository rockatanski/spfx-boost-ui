import * as React from 'react';
import { makeStyles, Popover, PopoverSurface, PopoverTrigger, tokens } from '@fluentui/react-components';

import { SpFormatterReactContextValue } from '../SpFormatterContext';

export type SpFormatterInlineEditProps = {
  fieldName: string;
  ctx: SpFormatterReactContextValue;
  children: React.ReactElement;
};

/** the edit field is at least this wide (small columns) */
const MIN_WIDTH = 180

const useStyles = makeStyles({
  surface: {
    padding: 0,
    borderRadius: tokens.borderRadiusNone,
    border: 'none',
    display: 'flex',
    boxSizing: 'border-box',
    outlineStyle: 'none',
    // same frame as the grid edit (above the control)
    '::after': {
      content: '""',
      position: 'absolute',
      inset: 0,
      boxShadow: `inset 0 0 0 1.5px ${tokens.colorBrandStroke1}`,
      pointerEvents: 'none',
      zIndex: 1,
    },
    // the control is exactly as wide as the editor: Fluent's own minimum widths (e.g. 250px of the Dropdown)
    // and the default width of <input> would stick out on the right ('[class]' makes the rule win over the control's own classes)
    '& > [class]': {
      flexGrow: 1,
      width: '100%',
      minWidth: 0,
      maxWidth: '100%',
      boxSizing: 'border-box',
    },
    '& input, & button[role="combobox"]': {
      minWidth: 0,
    },
  },
})

/**
 * Inline edit of the formatter ("inlineEditField"): the control (same as the grid edit) is placed over the cell,
 * values are saved when the control reports them (blur, select, click). Escape discards, Enter / click outside saves.
 */
export const SpFormatterInlineEdit: React.FC<SpFormatterInlineEditProps> = ({
  fieldName,
  ctx,
  children
}) => {
  const classes = useStyles()

  const [state, setState] = React.useState<{
    open: boolean;
    target?: HTMLElement;
    width?: number;
    height?: number;
  }>({ open: false })

  const surfaceRef = React.useRef<HTMLDivElement>(null)
  const canceling = React.useRef(false)

  const save = (value: unknown) => {
    if (canceling.current) return

    ctx.onAction?.(
      {
        action: 'setValue',
        actionInput: { [fieldName]: value }
      },
      ctx.row,
      ctx.rowIndex
    )
  }

  /**
   * Focus moves to the surface -> the control saves its value on blur (relatedTarget !== null)
   */
  const commit = () => {
    if (surfaceRef.current?.contains(document.activeElement) && document.activeElement !== surfaceRef.current) {
      surfaceRef.current.focus({ preventScroll: true })
    }
  }

  const close = (cancel: boolean) => {
    canceling.current = cancel

    if (!cancel) commit()

    setState({ open: false })

    setTimeout(() => { canceling.current = false }, 0)
  }

  /**
   * Click outside: save before the focus moves (controls like the dropdown save only on blur to another element)
   */
  React.useEffect(() => {
    if (!state.open) return

    const onMouseDown = (ev: MouseEvent) => {
      const target = ev.target as HTMLElement
      if (surfaceRef.current?.contains(target)) return

      // popups of the control (listbox, calendar, ...)
      if (target?.closest?.('[data-portal-node], [role="listbox"], [role="dialog"], [role="menu"], [role="option"]')) return

      commit()
    }

    document.addEventListener('mousedown', onMouseDown, true)

    return () => document.removeEventListener('mousedown', onMouseDown, true)
  }, [state.open])

  const onOpenChange = (ev: any, data: { open: boolean }) => {
    if (!data.open) {
      // Escape = discard, click outside = save
      close(ev?.type === 'keydown' && ev?.key === 'Escape')
      return
    }

    const trigger = (ev?.currentTarget ?? ev?.target) as HTMLElement

    // grid edit of the surrounding table is active: the grid opens its own editor
    if (trigger?.closest?.('[data-grid-cell]')) return

    // place the control over the whole table cell (no padding), otherwise over the formatter element
    const target = (trigger?.closest?.('.fui-TableCell') as HTMLElement) ?? trigger
    const rect = target?.getBoundingClientRect()

    setState({
      open: true,
      target,
      width: rect ? Math.max(rect.width, MIN_WIDTH) : undefined,
      height: rect?.height,
    })
  }

  const onKeyDown = (ev: React.KeyboardEvent<HTMLDivElement>) => {
    const element = ev.target as HTMLElement
    const expanded = element?.getAttribute?.('aria-expanded') === 'true'

    if (ev.key === 'Enter' && !ev.shiftKey && !expanded && element?.tagName !== 'TEXTAREA') {
      ev.preventDefault()
      close(false)
    }
  }

  return (
    <Popover
      positioning={{
        target: state.target,
        coverTarget: true,
        position: 'below',
        align: 'start',
        offset: 0,
      }}
      open={state.open}
      size="small"
      surfaceMotion={null}
      onOpenChange={onOpenChange}
    >
      <PopoverTrigger disableButtonEnhancement>
        {children}
      </PopoverTrigger>
      <PopoverSurface
        ref={surfaceRef}
        tabIndex={-1}
        className={classes.surface}
        style={{
          width: state.width,
          minHeight: state.height,
        }}
        onKeyDown={onKeyDown}
        // no click on the row / cell behind the editor
        onClick={(ev) => ev.stopPropagation()}
      >
        {state.open && ctx.onEditFieldRenderer?.(
          fieldName,
          ctx.row,
          ctx.rowSchema,
          ctx.rowIndex,
          save
        )}
      </PopoverSurface>
    </Popover>
  )
}
