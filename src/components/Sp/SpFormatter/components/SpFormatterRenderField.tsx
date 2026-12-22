import * as React from 'react';

import { SpFormatterRendererProps, useSpFormatter } from '../useSpFormatter';

/** Renders a column formatter (fieldCf) for one row */
export const SpFormatterRenderField: React.FC<SpFormatterRendererProps> = (props) => {
  const { renderField } = useSpFormatter({ rootClassName: 'sp-field-customFormatter', ...props });
  return renderField();
};
