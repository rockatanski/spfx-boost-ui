/**
 * Global ts definitions
 * 
 */

/**
 * Declare .svg files as modules
 */
declare module '*.svg' {
    import React from 'react';

    export const ReactComponent: React.FunctionComponent<React.SVGProps<
        SVGSVGElement
    > & { title?: string }>;

    const src: string;
    export default src;
}

declare module '*.webp' {
    import React from 'react';

    export const ReactComponent: React.FunctionComponent<any>;

    const src: string;
    export default src;
}

declare module '*.png' {
    import React from 'react';

    export const ReactComponent: React.FunctionComponent<any>;

    const src: string;
    export default src;
}

declare module "*.css" {
    const content: { [className: string]: string };
    export default content;
}

/** SPFx AMD define for the localized resource files (src/i18n) */
declare const define: <T>(deps: string[], factory: () => T) => void
