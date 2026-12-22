import * as React from 'react';
import { userEvent } from 'storybook/test';
import { Caption1Strong, makeStyles, tokens } from '@fluentui/react-components';

const useStyles = makeStyles({
  grid: { display: 'flex', flexWrap: 'wrap', gap: tokens.spacingHorizontalXXL, alignItems: 'flex-start' },
  column: { display: 'flex', flexDirection: 'column', gap: tokens.spacingVerticalXL },
  cell: { display: 'flex', flexDirection: 'column', gap: tokens.spacingVerticalS, minWidth: '220px' },
  label: { color: tokens.colorNeutralForeground3 },
});

export type Variant = { label: string; node: React.ReactNode };

/** Variants side by side with a caption, like the Fluent UI docs */
export const Variants: React.FC<{ items: Variant[]; vertical?: boolean }> = ({ items, vertical }) => {
  const classes = useStyles();
  return (
    <div className={vertical ? classes.column : classes.grid}>
      {items.map((item) => (
        <div key={item.label} className={classes.cell}>
          <Caption1Strong className={classes.label}>{item.label}</Caption1Strong>
          {item.node}
        </div>
      ))}
    </div>
  );
};

export const SIZES = ['small', 'medium', 'large'] as const;
export const APPEARANCES = ['outline', 'underline', 'filled-darker', 'filled-lighter'] as const;

export const WEB_URL = 'https://contoso.sharepoint.com/sites/demo';
export const LIST_ID = 'a1b2c3d4-0001-4000-8000-000000000001';

/** Clicks into the first input of the story, so the popup (suggestions) opens */
export const openPopup = async ({ canvasElement }: { canvasElement: HTMLElement }) => {
  const input = canvasElement.querySelector('input') as HTMLInputElement;
  if (!input) return;
  await userEvent.click(input);
  await new Promise((r) => setTimeout(r, 1200));
};

export const typeInto = (text: string) => async ({ canvasElement }: { canvasElement: HTMLElement }) => {
  const input = canvasElement.querySelector('input') as HTMLInputElement;
  if (!input) return;
  await userEvent.click(input);
  await userEvent.type(input, text);
  await new Promise((r) => setTimeout(r, 800));
};

/** play(): clicks the first button or combobox of the story (opens dropdowns and popovers) */
export const clickFirst = (selector = 'button, [role="combobox"], input') => async ({ canvasElement }: { canvasElement: HTMLElement }) => {
  const el = canvasElement.querySelector(selector) as HTMLElement;
  if (el) await userEvent.click(el);
  await new Promise((r) => setTimeout(r, 800));
};
