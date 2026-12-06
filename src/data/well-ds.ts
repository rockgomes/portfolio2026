// The Well design system as content, for the case study page /project/well---design-system.
// Every value here was read from the Figma file (well-primitives and well-semantic collections, and the kit's own
// "3. Mode" collection) in November 2026. The hex values describe the Well system and the shadcn kit; they are not
// this site's styles.
import type { Pin } from './flex-academy';

/** Well's own raw colours (Figma collection well-primitives): [name, hex]. */
export const primitives: [string, string][] = [
  ['hale/50', '#e6edf1'], ['hale/100', '#ccdae3'], ['hale/200', '#99b5c7'], ['hale/300', '#668faa'], ['hale/400', '#336a8e'], ['hale/500', '#014c6b'], ['hale/600', '#013d56'], ['hale/700', '#012e40'], ['hale/800', '#011e2b'], ['hale/900', '#000f15'],
  ['red/50', '#feecec'], ['red/100', '#fbdada'], ['red/200', '#f7b5b5'], ['red/300', '#f28f8f'], ['red/400', '#ec6a6a'], ['red/500', '#d80606'], ['red/600', '#ae0505'], ['red/700', '#830404'], ['red/800', '#590202'], ['red/900', '#2e0101'],
  ['orange/50', '#fef0e8'], ['orange/100', '#fce2d1'], ['orange/200', '#f9c4a3'], ['orange/300', '#f6a775'], ['orange/400', '#f28a48'], ['orange/500', '#de5000'], ['orange/600', '#b24000'], ['orange/700', '#863000'], ['orange/800', '#592000'], ['orange/900', '#2d1000'],
  ['amber/50', '#fef8ec'], ['amber/100', '#fef1d9'], ['amber/200', '#fde3b3'], ['amber/300', '#fbd48c'], ['amber/400', '#fac666'], ['amber/500', '#f59e0b'], ['amber/600', '#c47e09'], ['amber/700', '#935f07'], ['amber/800', '#623f04'], ['amber/900', '#312002'],
  ['yellow/50', '#fefcec'], ['yellow/100', '#fef9d9'], ['yellow/200', '#fdf3b3'], ['yellow/300', '#fced8c'], ['yellow/400', '#fae766'], ['yellow/500', '#fbbf24'], ['yellow/600', '#c9991d'], ['yellow/700', '#977316'], ['yellow/800', '#644c0e'], ['yellow/900', '#322607'],
  ['neutral/50', '#fafafa'], ['neutral/100', '#f4f4f4'], ['neutral/200', '#e2e2e2'], ['neutral/300', '#c8c8c8'], ['neutral/400', '#ababab'], ['neutral/500', '#888888'], ['neutral/600', '#636363'], ['neutral/700', '#454545'], ['neutral/800', '#333333'], ['neutral/900', '#262525'],
  ['tonic/dark', '#006666'], ['tonic/default', '#03a58e'], ['tonic/light', '#99e3d9'], ['blue/sky', '#cfebf6'], ['blue/bright', '#2359bf'], ['purple/default', '#744a96'], ['purple/light', '#c495ea'], ['violet/default', '#ead2f9'], ['violet/light', '#fdecff'], ['misc/burgundy', '#81280c'],
  ['misc/white', '#ffffff'], ['misc/black', '#262525'],
];
const hexOf = Object.fromEntries(primitives);

/** The colour wall: one row per colour family. White and black are left out (they repeat other swatches). */
export const families = ['hale', 'red', 'orange', 'amber', 'yellow', 'neutral'].map((f) => ({ name: f, swatches: primitives.filter(([n]) => n.startsWith(`${f}/`)) }))
  .concat([{ name: 'brand extras', swatches: primitives.filter(([n]) => /^(tonic|blue|purple|violet)\/|burgundy/.test(n)) }]);

/** Named tokens (Figma collection well-semantic): name -> the raw colour it points at. The last three were added in 2026 for this case study. */
export const semantic: Record<string, string> = {
  'color/primary/default': 'hale/500', 'color/text/primary': 'neutral/900', 'color/text/secondary': 'neutral/600', 'color/surface/default': 'misc/white',
  'color/feedback/error': 'red/500',
  'color/button/primary/bg': 'hale/500', 'color/button/primary/bg-hover': 'hale/600', 'color/button/primary/bg-disabled': 'hale/300', 'color/button/primary/fg': 'misc/white', 'color/button/primary/fg-disabled': 'misc/white',
  'color/button/secondary/bg': 'hale/50', 'color/button/secondary/bg-hover': 'hale/100', 'color/button/secondary/bg-disabled': 'hale/50', 'color/button/secondary/fg': 'hale/500', 'color/button/secondary/fg-disabled': 'hale/300',
  'color/button/destructive/bg': 'red/500', 'color/button/destructive/bg-hover': 'red/600', 'color/button/destructive/bg-disabled': 'red/100', 'color/button/destructive/fg': 'misc/white', 'color/button/destructive/fg-disabled': 'red/200',
  'color/button/outline/border': 'neutral/200', 'color/button/outline/border-hover': 'neutral/400', 'color/button/outline/bg': 'misc/white', 'color/button/outline/bg-hover': 'neutral/100', 'color/button/outline/fg': 'hale/500', 'color/button/outline/fg-disabled': 'neutral/400',
  'color/button/ghost/bg-hover': 'neutral/100', 'color/button/ghost/fg': 'hale/500', 'color/button/ghost/fg-disabled': 'neutral/400',
  'color/button/link/fg': 'hale/500', 'color/button/link/fg-hover': 'hale/600', 'color/button/link/fg-disabled': 'neutral/400',
  'color/border/input': 'neutral/500', 'color/border/focus': 'hale/500', 'color/surface/selected': 'hale/50',
};
/** The hex value of a Well token (a named token or a raw colour). */
export const well = (token: string) => hexOf[semantic[token] ?? token];

/** The kit's own tokens (Figma collection "3. Mode", Light), as the file holds them. */
export const kit: Record<string, string> = {
  'base/primary': '#171717', 'base/primary-foreground': '#fafafa', 'base/secondary': '#f5f5f5', 'base/secondary-foreground': '#171717',
  'base/destructive': '#dc2626', 'base/destructive-foreground': '#fef2f2', 'base/background': '#ffffff', 'base/foreground': '#0a0a0a',
  'base/accent': '#f5f5f5', 'base/input': '#e5e5e5', 'base/ring': '#a3a3a3', 'base/muted-foreground': '#737373',
};

/** WCAG contrast ratio of two hex colours. */
export function contrast(a: string, b: string) {
  const lum = (hex: string) => {
    const [r, g, bl] = [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16) / 255).map((c) => (c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4));
    return 0.2126 * r + 0.7152 * g + 0.0722 * bl;
  };
  const [hi, lo] = [lum(a), lum(b)].sort((x, y) => y - x);
  return (hi + 0.05) / (lo + 0.05);
}

/** One row of the contrast table: the pair in Well, the same pair in the kit (if the kit has it), and what WCAG asks. */
export type ContrastRow = { pair: string; kind: 'text' | 'line'; well: [fg: string, bg: string]; kit?: [fg: string, bg: string]; needs: number; later?: boolean };
export const contrastRows: ContrastRow[] = [
  { pair: 'Primary button text', kind: 'text', well: [well('color/button/primary/fg'), well('color/button/primary/bg')], kit: [kit['base/primary-foreground'], kit['base/primary']], needs: 4.5 },
  { pair: 'Red button text', kind: 'text', well: [well('color/button/destructive/fg'), well('color/button/destructive/bg')], kit: [kit['base/destructive-foreground'], kit['base/destructive']], needs: 4.5 },
  { pair: 'Supporting text on white', kind: 'text', well: [well('color/text/secondary'), '#ffffff'], kit: [kit['base/muted-foreground'], '#ffffff'], needs: 4.5 },
  { pair: 'Error text on white', kind: 'text', well: [well('color/feedback/error'), '#ffffff'], kit: [kit['base/destructive'], '#ffffff'], needs: 4.5 },
  { pair: 'Warning badge: dark text on a pale fill', kind: 'text', well: [well('amber/800'), well('amber/100')], needs: 4.5 },
  { pair: 'Input focus ring', kind: 'line', well: [well('color/border/focus'), '#ffffff'], kit: [kit['base/ring'], '#ffffff'], needs: 3, later: true },
  { pair: 'Input border', kind: 'line', well: [well('color/border/input'), '#ffffff'], kit: [kit['base/input'], '#ffffff'], needs: 3, later: true },
];

// ---- Playground: the Button and the Input, with Well tokens or with the kit's tokens ----
export const sets = ['Well', 'shadcn'] as const;
export const variants = ['Primary', 'Secondary', 'Destructive', 'Outline', 'Ghost', 'Link'] as const;
export const buttonStates = ['Default', 'Hover', 'Focus', 'Loading', 'Disabled'] as const;
/** Button sizes, from the Figma component: height, side padding, font size and line height. */
export const sizes = { Small: [32, 12, 12, 16], Default: [36, 16, 14, 20], Large: [40, 32, 14, 20] } as const;
export const inputStates = ['Default', 'Focus', 'Filled', 'Error', 'Disabled'] as const;

/** One line of the token list under the playground. */
export type TokenLine = { token: string; what: string; value: string; color?: string };
export type Look = { vars: Record<string, string>; lines: TokenLine[]; off: boolean };
const RING = 'rgba(163, 163, 163, 0.5)'; // base/ring at 50%, the kit's focus ring. The Well Button still uses it.
const line = (token: string, what: string, hex: string, from?: string): TokenLine => ({ token, what, value: from ? `${hex} · ${from}` : hex, color: hex });

export function buttonLook(set: number, variant: number, state: number): Look {
  const st = buttonStates[state];
  const off = st === 'Loading' || st === 'Disabled';
  const vars: Record<string, string> = { '--bg': 'transparent', '--bd': 'transparent', '--ring': 'none', '--op': '1', '--td': 'none' };
  const lines: TokenLine[] = [];
  if (set === 0) {
    const v = variants[variant].toLowerCase();
    const name = (part: string) => `color/button/${v}/${part}`;
    const has = (part: string) => name(part) in semantic;
    const use = (cssVar: string, part: string, what: string) => { vars[cssVar] = well(name(part)); lines.push(line(name(part), what, well(name(part)), semantic[name(part)])); };
    const bg = off && has('bg-disabled') ? 'bg-disabled' : st === 'Hover' && has('bg-hover') ? 'bg-hover' : has('bg') ? 'bg' : '';
    if (bg) use('--bg', bg, 'background');
    use('--fg', off ? 'fg-disabled' : st === 'Hover' && has('fg-hover') ? 'fg-hover' : 'fg', 'label');
    if (has('border')) use('--bd', st === 'Hover' ? 'border-hover' : 'border', 'border');
  } else {
    const k = (cssVar: string, token: string, what: string, alpha = 1) => {
      const hex = kit[token];
      vars[cssVar] = alpha < 1 ? `color-mix(in srgb, ${hex} ${alpha * 100}%, transparent)` : hex;
      lines.push({ token, what, value: alpha < 1 ? `${hex} at ${alpha * 100}%` : hex, color: hex });
    };
    const hover = st === 'Hover';
    if (variant === 0) { k('--bg', 'base/primary', 'background', hover ? 0.9 : 1); k('--fg', 'base/primary-foreground', 'label'); }
    if (variant === 1) { k('--bg', 'base/secondary', 'background', hover ? 0.8 : 1); k('--fg', 'base/secondary-foreground', 'label'); }
    if (variant === 2) { k('--bg', 'base/destructive', 'background', hover ? 0.9 : 1); k('--fg', 'base/destructive-foreground', 'label'); }
    if (variant === 3) { k('--bg', hover ? 'base/accent' : 'base/background', 'background'); k('--fg', 'base/foreground', 'label'); k('--bd', 'base/input', 'border'); }
    if (variant === 4) { if (hover) k('--bg', 'base/accent', 'background'); k('--fg', 'base/foreground', 'label'); }
    if (variant === 5) { k('--fg', 'base/primary', 'label'); if (hover) vars['--td'] = 'underline'; }
    if (off) { vars['--op'] = '0.5'; lines.push({ token: 'opacity', what: 'the whole button', value: '50%' }); }
  }
  if (st === 'Focus') { vars['--ring'] = `0 0 0 3px ${RING}`; lines.push({ token: 'base/ring', what: 'focus ring, a kit token', value: `${kit['base/ring']} at 50%`, color: kit['base/ring'] }); }
  return { vars, lines, off };
}

export function inputLook(set: number, state: number): Look {
  const st = inputStates[state];
  const vars: Record<string, string> = { '--ring': 'none', '--op': st === 'Disabled' ? '0.5' : '1' };
  const lines: TokenLine[] = [];
  const pick = (cssVar: string, wellToken: string, kitToken: string, what: string) => {
    const [token, hex] = set === 0 ? [wellToken, well(wellToken)] : [kitToken, kit[kitToken]];
    vars[cssVar] = hex;
    lines.push(line(token, what, hex, set === 0 ? semantic[wellToken] : undefined));
  };
  pick('--label', 'color/text/primary', 'base/foreground', 'label');
  pick('--bg', 'color/surface/default', 'base/background', 'field background');
  if (st === 'Error') pick('--bd', 'color/feedback/error', 'base/destructive', 'border and message');
  else if (st === 'Focus') pick('--bd', 'color/border/focus', 'base/ring', 'border and focus ring');
  else pick('--bd', 'color/border/input', 'base/input', 'border');
  if (st === 'Filled') pick('--text', 'color/text/primary', 'base/foreground', 'typed text');
  else pick('--text', 'color/text/secondary', 'base/muted-foreground', 'placeholder');
  vars['--help'] = st === 'Error' ? vars['--bd'] : set === 0 ? well('color/text/secondary') : kit['base/muted-foreground'];
  if (st === 'Focus') vars['--ring'] = `0 0 0 3px color-mix(in srgb, ${vars['--bd']} ${set === 0 ? 25 : 50}%, transparent)`;
  if (st === 'Disabled') lines.push({ token: 'opacity', what: 'the whole field', value: '50%' });
  return { vars, lines, off: st === 'Disabled' };
}

// ---- Pins (InspectPins): x, y, w, h are pixels on each picture ----
/** The large primary Button at 4x (444 x 176 picture; the button itself is 428 x 160 with an 8px margin). */
export const buttonPins: Pin[] = [
  { name: 'Button', kind: 'Container: background, corner radius and padding', x: 8, y: 8, w: 428, h: 160, props: [['c', 'color/button/primary/bg', 'background'], ['s', 'radius', 'corner radius'], ['s', 'padding-y', 'padding top and bottom'], ['s', 'padding-x', 'padding left and right, large size']] },
  { name: 'Label', kind: 'Label: colour and text style', x: 132, y: 56, w: 180, h: 64, props: [['c', 'color/button/primary/fg', 'label'], ['t', 'Button label', 'Gilroy Alt Medium, 14 on 20']] },
];
export const buttonPinTokens: Record<string, [string, string]> = Object.fromEntries(['color/button/primary/bg', 'color/button/primary/fg'].map((t) => [t, [well(t), well(t)]]));
export const buttonPinSpaces: Record<string, string> = { radius: '8', 'padding-y': '8', 'padding-x': '32' };

/** The patients tab of a care home (1280 x 900). */
export const patientsPins: Pin[] = [
  { name: 'Navigation', kind: 'Back-office navigation', x: 6, y: 76, w: 44, h: 288 },
  { name: 'Header', kind: 'Care home header', x: 80, y: 81, w: 1176, h: 127 },
  { name: 'Tabs', kind: 'Tabs', x: 96, y: 176, w: 640, h: 32 },
  { name: 'Segmented', kind: 'Segmented control', x: 80, y: 233, w: 299, h: 35 },
  { name: 'Button', kind: 'Button, secondary', x: 1117, y: 233, w: 139, h: 35 },
  { name: 'Input', kind: 'Input', x: 103, y: 304, w: 336, h: 36 },
  { name: 'Table', kind: 'Table', x: 103, y: 354, w: 1129, h: 524 },
];
/** One order, opened from the cycle view (1280 x 897). */
export const orderPins: Pin[] = [
  { name: 'Dialog', kind: 'Dialog', x: 178, y: 42, w: 923, h: 812 },
  { name: 'Badge', kind: 'Badge', x: 202, y: 66, w: 132, h: 20 },
  { name: 'Table', kind: 'Table', x: 202, y: 278, w: 430, h: 280 },
  { name: 'Alert', kind: 'Alert', x: 684, y: 508, w: 356, h: 46 },
  { name: 'Buttons', kind: 'Button, secondary and primary', x: 650, y: 794, w: 428, h: 36 },
];
