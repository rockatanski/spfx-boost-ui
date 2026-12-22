import * as React from 'react';
import { Popover, PopoverSurface, PopoverTrigger } from '@fluentui/react-components';

export type SpFormatterHoverCardProps = {
  content: () => React.ReactNode;
  children: React.ReactElement;
};

/** Wraps a formatter-rendered element and shows a card (e.g. profile card of "defaultHoverField") on hover */
export const SpFormatterHoverCard: React.FC<SpFormatterHoverCardProps> = ({ content, children }) => (
  <Popover withArrow openOnHover openOnContext={false} mouseLeaveDelay={0} positioning="below-start">
    <PopoverTrigger disableButtonEnhancement>{children}</PopoverTrigger>
    <PopoverSurface style={{ padding: 0, overflow: 'visible' }}>{content()}</PopoverSurface>
  </Popover>
);
