import * as React from 'react';

import { SpFormatterRendererProps, useSpFormatter } from '../useSpFormatter';
import { mergeClasses } from '@fluentui/react-components';
import { useSpFormatterContext } from '../SpFormatterContext';

export const SpFormatterRenderRowWithClass: React.FC<React.PropsWithChildren<SpFormatterRendererProps & { className?: string }>> = (props) => {
    const {children, className, ...restProps} = props;

    const {
        getAdditionalRowClass
    } = useSpFormatter(restProps)

    return (
        <div className={mergeClasses(className, getAdditionalRowClass())}>{children}</div>
    );
}