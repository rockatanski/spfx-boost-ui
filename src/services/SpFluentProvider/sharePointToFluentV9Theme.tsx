
import {
  Theme,
  webLightTheme,
  webDarkTheme,
  createLightTheme,
  createDarkTheme,
} from "@fluentui/react-components";

type SharePointPalette = Partial<{
  themeLighterAlt: string; themeLighter: string; themeLight: string;
  themeTertiary: string; themeSecondary: string; themePrimary: string;
  themeDarkAlt: string; themeDark: string; themeDarker: string;
  white: string; black: string;
  neutralLighterAlt: string; neutralLighter: string; neutralLight: string;
  neutralQuaternaryAlt: string; neutralQuaternary: string;
  neutralTertiaryAlt: string; neutralTertiary: string;
  neutralSecondary: string; neutralPrimaryAlt: string; neutralPrimary: string;
  neutralDark: string;
  primaryBackground: string; primaryText: string; bodyBackground: string; bodyText: string;
  link: string; linkHovered: string;
}>;

function toRGB(hex?: string): [number, number, number] | undefined {
  if (!hex) return;
  const h = hex.trim().replace(/^#/, "");
  if (![3,4,6,8].includes(h.length)) return;
  const norm = h.length === 3 || h.length === 4
    ? h.split("").map(c => c + c).join("").slice(0,6)
    : h.slice(0,6);
  const r = parseInt(norm.slice(0,2), 16);
  const g = parseInt(norm.slice(2,4), 16);
  const b = parseInt(norm.slice(4,6), 16);
  return [r,g,b];
}

function luminance(hex?: string): number {
  const rgb = toRGB(hex);
  if (!rgb) return 0;
  const [r,g,b] = rgb.map(v => {
    const srgb = v / 255;
    return srgb <= 0.03928 ? srgb / 12.92 : Math.pow((srgb + 0.055) / 1.055, 2.4);
  });
  return 0.2126*r + 0.7152*g + 0.0722*b;
}

function pick<T>(...vals: (T | undefined)[]): T | undefined {
  return vals.find(v => v !== undefined);
}

/**
 * Converts a SharePoint theme to a Fluent UI v9 theme: respects dark / light (isInverted) and sorts the brand colors by luminance.
 */
export function sharePointToFluentV9Theme(
  sp: SharePointPalette,
  opts?: { isInverted?: boolean; overrideNeutrals?: boolean }
): Theme {
  // 1) Detect isInverted (if not given)
  const inferredInverted = (() => {
    if (opts?.isInverted !== undefined) return opts.isInverted;
    // Heuristic: bodyBackground clearly darker than bodyText -> dark
    const bg = pick(sp.primaryBackground, sp.bodyBackground, sp.white, "#ffffff");
    const fg = pick(sp.primaryText, sp.bodyText, sp.neutralPrimary, "#1f1f1f");
    return luminance(bg) < luminance(fg); // dark background -> dark
  })();

  const base = inferredInverted ? webDarkTheme : webLightTheme;

  // 2) Collect candidates from the SharePoint theme and sort them by lightness
  const brandCandidates = [
    sp.themeLighterAlt, sp.themeLighter, sp.themeLight, sp.themeTertiary,
    sp.themeSecondary, sp.themePrimary, sp.themeDarkAlt, sp.themeDark, sp.themeDarker,
  ].filter(Boolean) as string[];

  // Fallback if SharePoint provides hardly any values:
  if (brandCandidates.length === 0) brandCandidates.push("#0078d4");

  const unique = Array.from(new Set(brandCandidates));
  // dark -> light
  const sorted = unique.sort((a, b) => luminance(b) - luminance(a))
                        .reverse();

  // Make sure there are at least 8-10 steps: repeat colors if needed
  const ramp = (targetLen: number) => {
    const arr: string[] = [];
    for (let i = 0; i < targetLen; i++) {
      arr.push(sorted[Math.floor(i * (sorted.length - 1) / Math.max(1, targetLen - 1))]);
    }
    return arr;
  };
  const steps = ramp(16); // 16 steps for 10..160

  // 3) Fluent v9 brand ramp: 10 = darkest, 160 = lightest
  const brand = {
    10:  steps[0],  20:  steps[1],  30:  steps[2],  40:  steps[3],
    50:  steps[4],  60:  steps[5],  70:  steps[6],  80:  steps[7],
    90:  steps[8],  100: steps[9],  110: steps[10], 120: steps[11],
    130: steps[12], 140: steps[13], 150: steps[14], 160: steps[15],
  } as const;

  // 4) Create the matching base theme (light / dark)
  const brandBase = inferredInverted ? createDarkTheme( brand ) : createLightTheme( brand );

  // 5) Override only a few important tokens
  const overrides: Partial<Theme> = {
    // Brand
    colorBrandBackground: pick(sp.themePrimary, brandBase.colorBrandBackground),
    colorBrandBackgroundHover: pick(sp.themeDarkAlt, sp.themeDark, brandBase.colorBrandBackgroundHover),
    colorBrandBackgroundPressed: pick(sp.themeDark, sp.themeDarker, brandBase.colorBrandBackgroundPressed),
    colorBrandForeground1: pick(sp.themePrimary, brandBase.colorBrandForeground1),
    colorBrandStroke1: pick(sp.themeSecondary, sp.themePrimary, brandBase.colorBrandStroke1),
  };

  if (opts?.overrideNeutrals) {
    overrides.colorNeutralBackground1 = pick(sp.bodyBackground, sp.white, brandBase.colorNeutralBackground1);
    overrides.colorNeutralForeground1 = pick(sp.bodyText, sp.neutralPrimary, brandBase.colorNeutralForeground1);
    overrides.colorNeutralStroke1     = pick(sp.neutralLight, sp.neutralQuaternaryAlt, brandBase.colorNeutralStroke1);
    overrides.colorNeutralStrokeAccessible = pick(sp.neutralPrimary, brandBase.colorNeutralStrokeAccessible);
    overrides.colorNeutralForegroundInvertedLink = pick(sp.link, overrides.colorBrandForeground1, brandBase.colorNeutralForegroundInvertedLink);
    overrides.colorNeutralForegroundInvertedLinkHover = pick(sp.linkHovered, overrides.colorBrandBackgroundHover, brandBase.colorNeutralForegroundInvertedLinkHover);
  }

  return { ...base, ...brandBase, ...overrides } as Theme;
}