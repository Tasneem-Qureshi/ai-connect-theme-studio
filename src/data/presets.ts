// Token structure mirrors @tensorpass/aiconnect-design/tokens.css so exported CSS
// drops straight into any production site with zero mapping overhead.

export interface AicColorTokens {
  ink: string;
  muted: string;
  surface: string;
  ground: string;
  border: string;
  accent: string;
  accentInk: string;
  cyan: string;
  halo: string;
  chip: string;
  chipInk: string;
  danger: string;
  focus: string;
  fieldEdge: string;
}

export interface AicDimensionTokens {
  radius: number;
  panelWidth: number;
  inlineHeight: number;
}

export interface BrandPreset {
  id: 'tensorpass' | 'atelier' | 'swiss' | 'ledger';
  name: string;
  summary: string;
  intent: string;
  dimensions: AicDimensionTokens;
  light: AicColorTokens;
  dark: AicColorTokens;
}

export const BRAND_PRESETS: BrandPreset[] = [
  {
    id: 'tensorpass',
    name: 'TensorPass Default',
    summary: 'Official AI Connect palette from packages/design/tokens.css.',
    intent: 'Neutral ink and white surfaces with cyan reserved strictly for the live connection.',
    dimensions: {
      radius: 24,
      panelWidth: 420,
      inlineHeight: 540,
    },
    light: {
      ink: '#0b0d12',
      muted: '#5e636d',
      surface: '#ffffff',
      ground: '#f6f7f9',
      border: '#e6e8ec',
      accent: '#0b0d12',
      accentInk: '#ffffff',
      cyan: '#0ab9f7',
      halo: '#e3f8fd',
      chip: '#ffffff',
      chipInk: '#0b0d12',
      danger: '#c4321f',
      focus: '#046b92',
      fieldEdge: '#7c818b',
    },
    dark: {
      ink: '#f3f4f6',
      muted: '#9aa0aa',
      surface: '#17181d',
      ground: '#0e0f13',
      border: '#2a2c33',
      accent: '#f3f4f6',
      accentInk: '#0e0f13',
      cyan: '#0ab9f7',
      halo: '#0c2a35',
      chip: '#17181d',
      chipInk: '#f3f4f6',
      danger: '#ff8a7a',
      focus: '#0ab9f7',
      fieldEdge: '#747986',
    },
  },
  {
    id: 'atelier',
    name: 'Atelier Paper',
    summary: 'Warm archival paper with forest ink and quiet botanical accents.',
    intent: 'Editorial storefronts, bookshops, and design publications that want zero tech glare.',
    dimensions: {
      radius: 16,
      panelWidth: 420,
      inlineHeight: 540,
    },
    light: {
      ink: '#1b2621',
      muted: '#525f57',
      surface: '#fffdf8',
      ground: '#f3efe6',
      border: '#ddd6c7',
      accent: '#1d5c45',
      accentInk: '#ffffff',
      cyan: '#1d5c45',
      halo: '#e4efe9',
      chip: '#fffdf8',
      chipInk: '#1b2621',
      danger: '#9f2a1f',
      focus: '#14533c',
      fieldEdge: '#6e756d',
    },
    dark: {
      ink: '#f2eee4',
      muted: '#b3afa2',
      surface: '#19211d',
      ground: '#101613',
      border: '#2f3a34',
      accent: '#d8e7dc',
      accentInk: '#111b16',
      cyan: '#66c2a0',
      halo: '#183329',
      chip: '#19211d',
      chipInk: '#f2eee4',
      danger: '#ff9687',
      focus: '#66c2a0',
      fieldEdge: '#7a887f',
    },
  },
  {
    id: 'swiss',
    name: 'Swiss Print',
    summary: 'High-contrast monochrome grid with crisp 4px corners and vermilion focus.',
    intent: 'Documentation portals, architecture studios, and technical manuals.',
    dimensions: {
      radius: 4,
      panelWidth: 440,
      inlineHeight: 540,
    },
    light: {
      ink: '#0d0d0d',
      muted: '#4d4d4d',
      surface: '#ffffff',
      ground: '#f2f2f0',
      border: '#d4d4d0',
      accent: '#b82e14',
      accentInk: '#ffffff',
      cyan: '#b82e14',
      halo: '#fae8e4',
      chip: '#ffffff',
      chipInk: '#0d0d0d',
      danger: '#9e1c0e',
      focus: '#b82e14',
      fieldEdge: '#666662',
    },
    dark: {
      ink: '#f5f5f2',
      muted: '#b0b0aa',
      surface: '#141414',
      ground: '#080808',
      border: '#2f2f2c',
      accent: '#f5f5f2',
      accentInk: '#0d0d0d',
      cyan: '#ff7054',
      halo: '#381913',
      chip: '#141414',
      chipInk: '#f5f5f2',
      danger: '#ff907a',
      focus: '#ff7054',
      fieldEdge: '#80807a',
    },
  },
  {
    id: 'ledger',
    name: 'Nocturne Ledger',
    summary: 'Precision slate surfaces paired with deep cobalt for financial tools.',
    intent: 'Wallets, SaaS workspaces, and developer tools demanding calm clarity.',
    dimensions: {
      radius: 12,
      panelWidth: 420,
      inlineHeight: 540,
    },
    light: {
      ink: '#0f1724',
      muted: '#4c596d',
      surface: '#ffffff',
      ground: '#f2f5f9',
      border: '#d8e0eb',
      accent: '#0f4fc4',
      accentInk: '#ffffff',
      cyan: '#0f4fc4',
      halo: '#e3ecfc',
      chip: '#ffffff',
      chipInk: '#0f1724',
      danger: '#b42318',
      focus: '#0b44ab',
      fieldEdge: '#69788e',
    },
    dark: {
      ink: '#edf2f8',
      muted: '#a2b0c4',
      surface: '#131a26',
      ground: '#0b0f17',
      border: '#253145',
      accent: '#6ea8ff',
      accentInk: '#081224',
      cyan: '#6ea8ff',
      halo: '#132744',
      chip: '#131a26',
      chipInk: '#edf2f8',
      danger: '#ff8a80',
      focus: '#6ea8ff',
      fieldEdge: '#72829b',
    },
  },
];

export const COLOR_FIELDS: ReadonlyArray<{
  group: string;
  key: keyof AicColorTokens;
  label: string;
  cssVar: string;
}> = [
  { group: 'Surfaces', key: 'surface', label: 'Surface', cssVar: '--aic-surface' },
  { group: 'Surfaces', key: 'ground', label: 'Ground', cssVar: '--aic-ground' },
  { group: 'Surfaces', key: 'border', label: 'Border', cssVar: '--aic-border' },
  { group: 'Surfaces', key: 'halo', label: 'Active halo', cssVar: '--aic-halo' },
  { group: 'Typography', key: 'ink', label: 'Primary ink', cssVar: '--aic-ink' },
  { group: 'Typography', key: 'muted', label: 'Muted text', cssVar: '--aic-muted' },
  { group: 'Typography', key: 'danger', label: 'Danger text', cssVar: '--aic-danger' },
  { group: 'Actions', key: 'accent', label: 'Accent fill', cssVar: '--aic-accent' },
  { group: 'Actions', key: 'accentInk', label: 'Accent ink', cssVar: '--aic-accent-ink' },
  { group: 'Actions', key: 'focus', label: 'Focus ring', cssVar: '--aic-focus' },
  { group: 'Actions', key: 'fieldEdge', label: 'Field border', cssVar: '--aic-field-edge' },
  { group: 'Actions', key: 'chip', label: 'Chip fill', cssVar: '--aic-chip' },
  { group: 'Actions', key: 'chipInk', label: 'Chip ink', cssVar: '--aic-chip-ink' },
];

export const PRESET_BY_ID = new Map(BRAND_PRESETS.map((preset) => [preset.id, preset]));
