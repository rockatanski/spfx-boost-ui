# AGENTS.md

Guide for AI coding agents (Copilot, Cursor, Claude Code, ...) working **in this repository**.
To *use* the library in an app, read [llms.txt](llms.txt) or [llms-full.txt](llms-full.txt).

## Layout

- `src/components/<Group>/<Component>`: components (Fluent UI v9, React 17 compatible). Groups: `Sp` (SharePoint / Microsoft 365), `Inputs`, `Complex`, `Display`, `Surfaces`, `Utilities`.
- `src/ai`: optional AI features (`AiProvider`, adapters, `generateFormatter`, `aiTextAction`, `AiFormatterGenerator`, `AiTextMenu`). Components must render nothing without an `AiProvider`. Stories use `.storybook/mocks/mockAiClient.ts`; never call a real model in stories or tests.
- `src/utilities`, `src/api`, `src/services`: only helpers that components use. Do not add unused helpers.
- `src/i18n/boostUi`: the only language module, `BoostUiStrings` (SPFx AMD format, de, en, pl, it, es, fr; resolved by a Vite plugin in Storybook; `STORYBOOK_LOCALE=de-de` builds another language). One key per component (e.g. `SpUrlInput.urlPlaceholder`) plus shared groups `Common`, `Calendar`, `Phone`, `Time`. Every UI text (labels, placeholders, tooltips, aria-labels) goes there in all six languages; no hard-coded UI text, no plain TS string objects, no other language modules. AI prompts and developer error messages stay English in code.
- `stories/*.stories.tsx`: one story per variant. The docs are generated from them.
- `.storybook/mocks`: SharePoint REST and Microsoft Graph mock (`fetchMock.ts`) with demo data (`data.ts`). Add routes there when a component calls a new endpoint.
- `docs/`: generated, do not edit by hand. Longer hand-written guides for a component go into `scripts/docs-guides/<component>.md` and are placed above its examples. `scripts/component-catalog.cjs` is the component list for `docs/README.md` and `llms.txt`.

## Commands

```bash
npm run typecheck        # tsc for src and stories
npm test                 # vitest (formatter engine, AI helpers)
npm run storybook        # dev server
npm run build-storybook
npm run docs             # screenshots + docs/components/*.md + docs/README.md + llms.txt (needs Playwright)
node scripts/generate-docs.cjs --only=timepicker,codeinput   # only these pages
node scripts/generate-docs.cjs --readme-only   # only docs/README.md and llms*.txt
```

## Rules

- PnPjs: import the side-effect modules a component needs (`@pnp/sp/webs`, `lists`, `items`, `fields`, ...) in that component. Do not rely on another module importing them.
- Fluent v9 structure for every component: `components/<Group>/<X>/components/<X>/` with `X.tsx` (forwardRef, `useX(props, ref)`, `useXStyles(state)`, `assertSlots`, JSX render inside X.tsx, `X.displayName`), `X.types.ts` (`XSlots`, `XProps`, `XState`), `useX.ts`, `useXStyles.styles.ts` (`xClassNames`, mutates slot classNames) and an `index.ts` that re-exports all four.
- API like Fluent v9: values use `value` / `defaultValue` + `onChange(ev, { value })`; popups use `open` / `defaultOpen` + `onOpenChange(ev, { open })`; selection components (pickers, selects, lists) use `selectedOptions` / `defaultSelectedOptions` + `onOptionSelect(ev, { optionValue, selectedOptions })`. No `selected`, `initial*` or `defaultValues` props. `ev` may be `null` for programmatic changes.
- Every component works uncontrolled (no start value needed).
- SharePoint / Graph components take the SPFx context only through `useSpComponentContext(props)`: optional `context` and `web` props (type `SpComponentContextProps`) win, the `SpContextProvider` fills the rest. No required `context` prop, never read `useSPContext()` directly in a component. Keep `context` / `web` out of the props spread onto DOM or Fluent slots.
- New component: add it to the group `index.ts`, write its own stories file `stories/<Category>.<X>.stories.tsx` with title `<Category>/<X>` (category = group in the catalog: Setup, Formatting, Pickers, Selects, Inputs, Display, AI, Utilities; docs folders follow it) (default, sizes, appearance, disabled, open, controlled), add it to `scripts/component-catalog.cjs`, run `npm run docs`.
- No license, backend, socket or app-settings code in this library.
