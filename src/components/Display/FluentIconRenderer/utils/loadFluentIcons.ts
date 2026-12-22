import * as React from 'react'

// eslint-disable-next-line @typescript-eslint/no-explicit-any
export type FluentIconsModule = Record<string, React.FC<any>>

/**
 * The icons are looked up by name, so webpack can't tree shake them by usage.
 * Loaded on demand instead from a generated module with the unsized icons only (scripts/generate-fluent-icons.js):
 * webpack puts it into its own chunk ("fluent-icons"), loaded once on first use.
 *
 * - unsized only: the sized variants (16/20/24/... px) would make the chunk ~4x bigger (whole package: ~23 MB minified)
 * - the generated module re-exports from the atomic modules (lib/atoms/svg/*), not from the package root:
 *   the named imports everywhere else resolve lib/icons/chunk-*, sharing them would keep all icons in the main bundle
 */
let iconsModule: FluentIconsModule | undefined
let iconsPromise: Promise<FluentIconsModule> | undefined

/** Sized names saved before (e.g. "Add24Regular") -> unsized icon ("AddRegular") */
const SIZED_ICON_REGEX = /(?:10|12|16|20|24|28|32|48)(Regular|Filled|Light|Color)$/

export const getFluentIcon = (icons: FluentIconsModule, iconName: string): React.FC<any> | null =>
    icons[iconName] ?? icons[iconName.replace(SIZED_ICON_REGEX, '$1')] ?? null

const loadFluentIcons = (): Promise<FluentIconsModule> => {
    if (!iconsPromise) {
        iconsPromise = import(/* webpackChunkName: 'fluent-icons' */ './fluentIcons.generated')
            .then((module) => {
                iconsModule = module as unknown as FluentIconsModule
                return iconsModule
            })
            .catch((error) => {
                // allow a retry on the next mount (e.g. network error)
                iconsPromise = undefined
                throw error
            })
    }

    return iconsPromise
}

export const useFluentIcons = (active: boolean): FluentIconsModule | undefined => {
    const [module, setModule] = React.useState<FluentIconsModule | undefined>(iconsModule)

    React.useEffect(() => {
        if (!active || module) return

        let mounted = true

        loadFluentIcons()
            .then((loaded) => mounted && setModule(() => loaded))
            .catch((error) => console.error('FluentIconRenderer: could not load @fluentui/react-icons', error))

        return () => {
            mounted = false
        }
    }, [active, module])

    return module
}

