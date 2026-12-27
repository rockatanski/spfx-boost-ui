import * as React from "react";

import { getIconClassName } from "@fluentui/style-utilities";

import {
  evaluate,
  getFieldReference,
  getObjectDisplayText,
  isSafeFormatterUrl,
  isSupportedInlineEditField,
  resolveCurrentField,
  URL_ATTRIBUTES,
  VALID_ATTRIBUTES,
  VALID_ELEMENTS,
  FormatterRowActionData,
  FormatterCustomCardProps,
  SpFormatterContextValue
} from './core';

import { SpFormatterCardPopover } from "./components/SpFormatterCardPopover";
import { SpFormatterInlineEdit } from "./components/SpFormatterInlineEdit";
import { SpFormatterHoverCard } from "./components/SpFormatterHoverCard";
import { SpFormatterReactContextValue } from "./SpFormatterContext";

const mergeClasses = (...classes: (string | undefined | null | false)[]): string =>
  classes.filter(Boolean).join(" ");

/**
 * Classes of the Fabric icon font. SharePoint registers its icons for all copies of @fluentui/style-utilities
 * on the page, the global classes ms-Icon--<name> are often missing there.
 */
export const defaultIconClassName = (iconName: string): string =>
  iconName ? mergeClasses(`ms-Icon ms-Icon--${iconName}`, getIconClassName(String(iconName))) : "";

export function formatterRenderer(cf: any, ctx: SpFormatterReactContextValue, key?: number | string, rootClassName?: string): React.ReactElement | null {
  if (!cf) return null;

  // forEach loop: "iteratorName in @currentField" or "iteratorName in [$Field]"
  if (cf.forEach) {
    const match = cf.forEach.match(/^(\w+)\s+in\s+(.+)$/);
    if (match) {
      const [, iteratorName, arrExpr] = match;
      const arr = evaluate(arrExpr, ctx);

      if (!Array.isArray(arr)) return null;
      
      return React.createElement(React.Fragment, { key },
        arr.map((item, i) => {
          const loopCtx: SpFormatterReactContextValue = {
            ...ctx,
            [iteratorName]: item,
            [`@loopIndex_${iteratorName}`]: i,
            rowIndex: i
          };

          return formatterRenderer({ ...cf, forEach: undefined }, loopCtx, i);
        })
      );
    }
  }

  // // $when - Conditional rendering
  // if (node.hasOwnProperty("$when")) {
  //   if (!evaluate(node.$when, ctx)) return null;
  // }

  // elmType Validation
  const tag = cf.elmType || "div";
  if (!VALID_ELEMENTS.includes(tag)) {
    console.warn(`[SPFormatter] Invalid elmType: ${tag}`);
    return null;
  }

  // Special handling for filepreview
  if (tag === "filepreview") {
    return renderFilePreview(cf, ctx, key);
  }
  
  // Build props object
  const props: Record<string, any> = { key };

  // Apply rootClassName to root element
  if (rootClassName) {
    props.className = props.className ? `${props.className} ${rootClassName}` : rootClassName;
  }

  // Attributes
  if (cf.attributes) {
    for (const [attrKey, val] of Object.entries(cf.attributes)) {
      // Validate attribute name
      if (!VALID_ATTRIBUTES.includes(attrKey) && !attrKey.startsWith("aria-") && !attrKey.startsWith("data-")) {
        continue;
      }
      const attrValue = evaluate(val, ctx);
      if (attrKey === 'iconName') {
          props.className = mergeClasses(props.className, (ctx.getIconClassName ?? defaultIconClassName)(attrValue))
          props.iconname = attrValue
      } else if (attrKey === 'class') { 
          props.className = mergeClasses(props.className, attrValue)
      } else if (attrValue !== undefined && attrValue !== null && attrValue !== '') {
          if (URL_ATTRIBUTES.includes(attrKey) && !isSafeFormatterUrl(attrKey, attrValue)) {
            console.warn(`[SPFormatter] Blocked unsafe ${attrKey}`);
            continue;
          }
          props[attrKey] = attrValue
      }
    }
  }

  // Style (as an object for React)
  if (cf.style) {
    const styles: Record<string, any> = {};
    for (const [styleKey, val] of Object.entries(cf.style)) {
      const v = evaluate(val, ctx);
      if (v !== null && v !== "") {
        styles[styleKey] = v;
      }
    }
    if (Object.keys(styles).length) {
      props.style = styles;
    }
  }

  // customRowAction - onClick Handler
  if (cf.customRowAction && ctx.onAction) {
    const rawAction = cf.customRowAction;
    
    props.onClick = (ev: React.MouseEvent) => {
      ev.preventDefault();
      ev.stopPropagation();
      
      const action = evaluate(rawAction.action, ctx) as FormatterRowActionData['action'];
      
      if (action === 'setValue') {
        const actionInput: Record<string, any> = {};
        
        if (rawAction.actionInput) {
          Object.keys(rawAction.actionInput).forEach(inputKey => {
            actionInput[inputKey] = evaluate(rawAction.actionInput[inputKey], ctx);
          });
        }
        
        ctx.onAction?.({ action, actionInput }, ctx.row, ctx.rowIndex);
      } else if (
        action === 'delete' || 
        action === 'editProps' || 
        action === 'defaultClick' || 
        action === 'share' || 
        action === 'openContextMenu' || 
        action === 'executeFlow' || 
        action === 'embed'
      ) {
        const actionParams = rawAction.actionParams ? evaluate(rawAction.actionParams, ctx) : undefined;
        ctx.onAction!({ action, actionParams }, ctx.row, ctx.rowIndex);
      }
    };
    
    // data attributes for debugging / inspection
    props['data-action'] = JSON.stringify(evaluate(rawAction, ctx));
    props['data-row-index'] = ctx.rowIndex;
  }

  // defaultHoverField: show the profile card on hover
  let hoverPersonaUserId: string | undefined;
  
  if (cf.defaultHoverField) {
    const evaluatedHoverField = evaluate(cf.defaultHoverField, ctx);

    // Treat an array with exactly one person (e.g. [$User] with single selection) as a scalar
    const hoverPerson = Array.isArray(evaluatedHoverField)
      ? (evaluatedHoverField.length === 1 ? evaluatedHoverField[0] : undefined)
      : evaluatedHoverField;

    hoverPersonaUserId = hoverPerson?.email || hoverPerson?.sip || hoverPerson?.id;

    if (hoverPersonaUserId) {
      props['data-hover-field'] = JSON.stringify(hoverPerson);
    }
  }

  // inlineEditField

  // columnFormatterReference
  if (cf.columnFormatterReference) {
    props['data-formatter-ref'] = cf.columnFormatterReference;
  }

  // Content / Children
  let children: React.ReactNode = null;

  if (cf.txtContent != null) {
    if (cf.txtContent === "@currentField") {
      const current = resolveCurrentField(ctx, undefined, true);
      // React can't render an object, e.g. a person without a type in the row schema
      children = current !== null && typeof current === 'object' && !React.isValidElement(current) ? getObjectDisplayText(current) : current;
    } else {
      const evaluated = evaluate(cf.txtContent, ctx);
      // Handle null/undefined
      if (evaluated == null) {
        children = "";
      // Handle objects (e.g. forEach iterator of taxonomy / lookup / person fields) - display text like SharePoint
      } else if (typeof evaluated === 'object') {
        children = getObjectDisplayText(evaluated);
      } else {
        // Final safeguard against [object X] strings
        const str = String(evaluated);
        if (str.startsWith('[object ')) {
          console.error('[txtContent] Problematic value:', { txtContent: cf.txtContent, evaluated, str });
          children = "";
        } else {
          children = str;
        }
      }
    }

  } else if (cf.children && Array.isArray(cf.children)) {
    children = cf.children.map((c: any, i: number) => formatterRenderer(c, ctx, i));
  }

  // multi line text: SharePoint keeps the line breaks of txtContent
  if (typeof children === 'string' && children.includes('\n') && !props.style?.['white-space'] && !props.style?.whiteSpace) {
    props.style = { ...props.style, whiteSpace: 'pre-line' };
  }

  // Self-closing tags have no children
  if (["img", "br", "hr", "input", "path"].includes(tag)) {
    let element: React.ReactElement = React.createElement(tag, props);

    // defaultHoverField: the profile card wins over customCardProps only if no explicit card is defined
    if (hoverPersonaUserId && !cf.customCardProps) {
      element = ctx.renderPersonaCard ? wrapWithPersonaCard(element, hoverPersonaUserId, ctx, key) : element;
    }
    
    // customCardProps - Wrap element in popover
    if (cf.customCardProps) {
      // formatter is NOT evaluated, it stays raw JSON for renderFn
      const { formatter, ...restCardProps } = cf.customCardProps;
      const evaluatedCardProps = evaluate(restCardProps, ctx);

      const cardProps: FormatterCustomCardProps = {
        ...evaluatedCardProps,
        formatter // keep the raw JSON
      };
      return React.createElement(SpFormatterCardPopover, {
        key,
        customCardProps: cardProps,
        ctx,
        renderFn: formatterRenderer,
        children: element
      });

    }
    
    return element;
  }

  if (cf.inlineEditField) {
    
    const fieldName = getFieldReference(cf.inlineEditField, ctx)

    const isSupported = isSupportedInlineEditField(ctx.rowSchema?.[fieldName]);
    
    if (isSupported) {
      props['data-inline-edit'] = fieldName;
      props['data-actionname'] = "inlineEdit" 
      props.className = mergeClasses(props.className, "sp-field-editorBorder")
      let element: React.ReactElement = React.createElement(tag, props, children);
      
     return React.createElement(SpFormatterInlineEdit, { key, fieldName, ctx, children: element });
    }

  }

  let element: React.ReactElement = React.createElement(tag, props, children);

  // defaultHoverField: the profile card wins over customCardProps only if no explicit card is defined
  if (hoverPersonaUserId && !cf.customCardProps) {
    element = ctx.renderPersonaCard ? wrapWithPersonaCard(element, hoverPersonaUserId, ctx, key) : element;
  } else if (cf.customCardProps) {
    // formatter is NOT evaluated, it stays raw JSON for renderFn
    const { formatter, ...restCardProps } = cf.customCardProps;
    const evaluatedCardProps = evaluate(restCardProps, ctx);

    const cardProps: FormatterCustomCardProps = {
      ...evaluatedCardProps,
      formatter // keep the raw JSON
    };

    return React.createElement(SpFormatterCardPopover, {
      key,
      customCardProps: cardProps,
      ctx,
      renderFn: formatterRenderer,
      children: element
    });
  }

  return element;
}

// ========== File Preview Renderer ==========
function renderFilePreview(node: any, ctx: SpFormatterContextValue, key?: number | string): React.ReactElement {
  const evaluatedSrc = node.attributes?.src ? evaluate(node.attributes.src, ctx) : "";
  const src = evaluatedSrc && isSafeFormatterUrl('src', evaluatedSrc) ? evaluatedSrc : "";
  const filePreviewProps = node.filePreviewProps ? evaluate(node.filePreviewProps, ctx) : {};
  
  const props: Record<string, any> = {
    key,
    className: "sp-field-customFormatter sp-filepreview",
    src
  };
  
  if (filePreviewProps.fileTypeIconClass) {
    props['data-file-icon-class'] = filePreviewProps.fileTypeIconClass;
  }
  if (filePreviewProps.brandTypeIconClass) {
    props['data-brand-icon-class'] = filePreviewProps.brandTypeIconClass;
  }
  
  return React.createElement('div', props);
}

// ========== defaultHoverField: profile card (pluggable, e.g. Microsoft Graph) ==========
function wrapWithPersonaCard(element: React.ReactElement, userId: string, ctx: SpFormatterReactContextValue, key?: number | string): React.ReactElement {
  return React.createElement(SpFormatterHoverCard, { key, content: () => ctx.renderPersonaCard!(userId), children: element });
}

