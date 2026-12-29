// Mirrors TensorPass's official WCAG 2.2 contrast test in packages/design/src/tokens.test.ts.

import type { AicColorTokens, AicDimensionTokens, BrandPreset } from '../data/presets.ts';

export const WCAG_TEXT = 4.5;
export const WCAG_GRAPHIC = 3.0;

const CHECK_PAIRS: ReadonlyArray<{
  foreground: keyof AicColorTokens;
  foregroundVar: string;
  background: keyof AicColorTokens;
  backgroundVar: string;
  threshold: number;
  kind: 'Text' | 'UI / Focus';
}> = [
  { foreground: 'ink', foregroundVar: '--aic-ink', background: 'surface', backgroundVar: '--aic-surface', threshold: WCAG_TEXT, kind: 'Text' },
  { foreground: 'ink', foregroundVar: '--aic-ink', background: 'ground', backgroundVar: '--aic-ground', threshold: WCAG_TEXT, kind: 'Text' },
  { foreground: 'ink', foregroundVar: '--aic-ink', background: 'halo', backgroundVar: '--aic-halo', threshold: WCAG_TEXT, kind: 'Text' },
  { foreground: 'muted', foregroundVar: '--aic-muted', background: 'surface', backgroundVar: '--aic-surface', threshold: WCAG_TEXT, kind: 'Text' },
  { foreground: 'muted', foregroundVar: '--aic-muted', background: 'ground', backgroundVar: '--aic-ground', threshold: WCAG_TEXT, kind: 'Text' },
  { foreground: 'muted', foregroundVar: '--aic-muted', background: 'halo', backgroundVar: '--aic-halo', threshold: WCAG_TEXT, kind: 'Text' },
  { foreground: 'danger', foregroundVar: '--aic-danger', background: 'surface', backgroundVar: '--aic-surface', threshold: WCAG_TEXT, kind: 'Text' },
  { foreground: 'danger', foregroundVar: '--aic-danger', background: 'ground', backgroundVar: '--aic-ground', threshold: WCAG_TEXT, kind: 'Text' },
  { foreground: 'accentInk', foregroundVar: '--aic-accent-ink', background: 'accent', backgroundVar: '--aic-accent', threshold: WCAG_TEXT, kind: 'Text' },
  { foreground: 'chipInk', foregroundVar: '--aic-chip-ink', background: 'chip', backgroundVar: '--aic-chip', threshold: WCAG_TEXT, kind: 'Text' },
  { foreground: 'focus', foregroundVar: '--aic-focus', background: 'surface', backgroundVar: '--aic-surface', threshold: WCAG_GRAPHIC, kind: 'UI / Focus' },
  { foreground: 'focus', foregroundVar: '--aic-focus', background: 'ground', backgroundVar: '--aic-ground', threshold: WCAG_GRAPHIC, kind: 'UI / Focus' },
  { foreground: 'fieldEdge', foregroundVar: '--aic-field-edge', background: 'surface', backgroundVar: '--aic-surface', threshold: WCAG_GRAPHIC, kind: 'UI / Focus' },
  { foreground: 'fieldEdge', foregroundVar: '--aic-field-edge', background: 'ground', backgroundVar: '--aic-ground', threshold: WCAG_GRAPHIC, kind: 'UI / Focus' },
];

export interface ContrastResult {
  id: string;
  foregroundVar: string;
  backgroundVar: string;
  foregroundHex: string;
  backgroundHex: string;
  ratio: number;
  threshold: number;
  kind: 'Text' | 'UI / Focus';
  pass: boolean;
}

export function isValidHex(value: string): boolean {
  return /^#[0-9a-f]{6}$/i.test(value.trim());
}

function relativeLuminance(hex: string): number {
  const safe = isValidHex(hex) ? hex.trim() : '#000000';
  const channels = [1, 3, 5].map((index) => Number.parseInt(safe.slice(index, index + 2), 16) / 255);
  const [red, green, blue] = channels.map((channel) =>
    channel <= 0.04045 ? channel / 12.92 : ((channel + 0.055) / 1.055) ** 2.4,
  );
  return 0.2126 * red + 0.7152 * green + 0.0722 * blue;
}

export function contrastRatio(first: string, second: string): number {
  const [lighter, darker] = [relativeLuminance(first), relativeLuminance(second)].sort((a, b) => b - a);
  return (lighter + 0.05) / (darker + 0.05);
}

export function evaluateTokens(tokens: AicColorTokens): ContrastResult[] {
  return CHECK_PAIRS.map((pair) => {
    const foregroundHex = tokens[pair.foreground];
    const backgroundHex = tokens[pair.background];
    const ratio = contrastRatio(foregroundHex, backgroundHex);
    return {
      id: `${pair.foreground}-on-${pair.background}`,
      foregroundVar: pair.foregroundVar,
      backgroundVar: pair.backgroundVar,
      foregroundHex,
      backgroundHex,
      ratio,
      threshold: pair.threshold,
      kind: pair.kind,
      pass: ratio >= pair.threshold,
    };
  });
}

function formatColorBlock(tokens: AicColorTokens, dims?: AicDimensionTokens): string {
  const lines = [
    `  --aic-ink: ${tokens.ink};`,
    `  --aic-muted: ${tokens.muted};`,
    `  --aic-surface: ${tokens.surface};`,
    `  --aic-ground: ${tokens.ground};`,
    `  --aic-border: ${tokens.border};`,
    `  --aic-accent: ${tokens.accent};`,
    `  --aic-accent-ink: ${tokens.accentInk};`,
    `  --aic-cyan: ${tokens.cyan};`,
    `  --aic-halo: ${tokens.halo};`,
    `  --aic-chip: ${tokens.chip};`,
    `  --aic-chip-ink: ${tokens.chipInk};`,
    `  --aic-danger: ${tokens.danger};`,
    `  --aic-focus: ${tokens.focus};`,
    `  --aic-field-edge: ${tokens.fieldEdge};`,
  ];
  if (dims) {
    lines.push(
      `  --aic-radius: ${dims.radius}px;`,
      `  --aic-panel-width: ${dims.panelWidth}px;`,
      `  --aic-inline-height: ${dims.inlineHeight}px;`,
    );
  }
  return lines.join('\n');
}

export function buildCssSnippet(
  preset: BrandPreset,
  lightTokens: AicColorTokens,
  darkTokens: AicColorTokens,
  dimensions: AicDimensionTokens,
): string {
  return [
    `/* AI Connect Theme Studio — ${preset.name} */`,
    `:root {`,
    formatColorBlock(lightTokens, dimensions),
    `}`,
    ``,
    `[data-aic-theme='dark'] {`,
    formatColorBlock(darkTokens),
    `  color-scheme: dark;`,
    `}`,
  ].join('\n');
}

export function toInlineStyleVars(
  tokens: AicColorTokens,
  dimensions: AicDimensionTokens,
): Record<string, string> {
  return {
    '--aic-ink': tokens.ink,
    '--aic-muted': tokens.muted,
    '--aic-surface': tokens.surface,
    '--aic-ground': tokens.ground,
    '--aic-border': tokens.border,
    '--aic-accent': tokens.accent,
    '--aic-accent-ink': tokens.accentInk,
    '--aic-cyan': tokens.cyan,
    '--aic-halo': tokens.halo,
    '--aic-chip': tokens.chip,
    '--aic-chip-ink': tokens.chipInk,
    '--aic-danger': tokens.danger,
    '--aic-focus': tokens.focus,
    '--aic-field-edge': tokens.fieldEdge,
    '--aic-radius': `${dimensions.radius}px`,
    '--aic-panel-width': `${dimensions.panelWidth}px`,
    '--aic-inline-height': `${dimensions.inlineHeight}px`,
  };
}
