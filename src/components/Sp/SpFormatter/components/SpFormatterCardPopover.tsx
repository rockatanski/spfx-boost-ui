import * as React from 'react';
import { Popover, PopoverSurface, PopoverTrigger, PositioningShorthand } from '@fluentui/react-components';

import { FormatterCustomCardProps } from '../core';
import { SpFormatterReactContextValue } from '../SpFormatterContext';

export type SpFormatterCardPopoverProps = {
  customCardProps: FormatterCustomCardProps;
  ctx: SpFormatterReactContextValue;
  renderFn: (cf: any, ctx: SpFormatterReactContextValue, key?: number | string) => React.ReactElement | null;
  children: React.ReactElement;
};

// Maps the SharePoint directionalHint to Fluent UI positioning
const mapDirectionalHint = (hint?: string): PositioningShorthand => {
  switch (hint) {
    case 'topCenter':
      return { position: 'above', align: 'center' };
    case 'topAutoEdge':
      return { position: 'above', align: 'start' };
    case 'topLeftEdge':
      return { position: 'above', align: 'start' };
    case 'topRightEdge':
      return { position: 'above', align: 'end' };
    case 'bottomCenter':
      return { position: 'below', align: 'center' };
    case 'bottomAutoEdge':
      return { position: 'below', align: 'start' };
    case 'bottomLeftEdge':
      return { position: 'below', align: 'start' };
    case 'bottomRightEdge':
      return { position: 'below', align: 'end' };
    case 'leftCenter':
      return { position: 'before', align: 'center' };
    case 'rightCenter':
      return { position: 'after', align: 'center' };
    default:
      return { position: 'above', align: 'center' };
  }
};

export const SpFormatterCardPopover: React.FC<SpFormatterCardPopoverProps> = ({
  customCardProps,
  ctx,
  renderFn,
  children
}) => {
  const { openOnEvent, directionalHint, isBeakVisible, formatter } = customCardProps;
  
  const positioning = mapDirectionalHint(directionalHint);

  return (
    <Popover
      withArrow={isBeakVisible !== false}
      openOnHover={openOnEvent === 'hover'}
      openOnContext={false}
      
      mouseLeaveDelay={200}
      positioning={positioning}
    >
      <PopoverTrigger disableButtonEnhancement>
        {children}
      </PopoverTrigger>
      <PopoverSurface
        style={{
          padding: 0,
          overflow: 'visible'
        }}
      >
        {formatter && renderFn(formatter, ctx)}
      </PopoverSurface>
    </Popover>
  )
}
