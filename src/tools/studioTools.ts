// Pure client-side ToolSource wired to the visitor's own AI Wallet.
// Exposes live contrast auditing, preset discovery, and approval-gated state switching.

import { toolError } from '@tensorpass/aiconnect';
import type { ToolDefinition, ToolSource } from '@tensorpass/aiconnect';
import type { Locale } from '@tensorpass/aiconnect-react';
import { BRAND_PRESETS, PRESET_BY_ID } from '../data/presets.ts';
import type { AicColorTokens, BrandPreset } from '../data/presets.ts';
import { evaluateTokens, isValidHex } from '../utils/contrast.ts';

export type StudioModule = 'inline' | 'panel' | 'popup' | 'page' | 'search';
export type StudioTheme = 'light' | 'dark' | 'auto';

export interface StudioStateSnapshot {
  presetId: BrandPreset['id'];
  theme: StudioTheme;
  locale: Locale;
  module: StudioModule;
  activeColors: AicColorTokens;
}

export interface StudioActions {
  getState: () => StudioStateSnapshot;
  applyPatch: (patch: {
    presetId?: BrandPreset['id'];
    theme?: StudioTheme;
    locale?: Locale;
    tokenKey?: keyof AicColorTokens;
    tokenValue?: string;
  }) => void;
}

const STUDIO_TOOL_DEFINITIONS: ToolDefinition[] = [
  {
    name: 'audit_theme_contrast',
    title: 'Audit theme contrast',
    description:
      'Runs the 14-pair WCAG 2.2 AA contrast audit on the currently active AI Connect Theme Studio palette and returns exact pass/fail ratios.',
    inputSchema: {
      type: 'object',
      properties: {},
    },
    annotations: {
      readOnlyHint: true,
    },
  },
  {
    name: 'list_brand_presets',
    title: 'List brand presets',
    description: 'Lists the four built-in AI Connect brand presets with their design intent and key colors.',
    inputSchema: {
      type: 'object',
      properties: {},
    },
    annotations: {
      readOnlyHint: true,
    },
  },
  {
    name: 'apply_studio_state',
    title: 'Apply studio state',
    description:
      'Updates the live Theme Studio preview to a chosen preset, theme mode (light/dark/auto), locale (en/fr/ar/he/zh), or specific color token hex value.',
    inputSchema: {
      type: 'object',
      properties: {
        presetId: {
          type: 'string',
          enum: ['tensorpass', 'atelier', 'swiss', 'ledger'],
          description: 'Brand preset identifier to activate.',
        },
        theme: {
          type: 'string',
          enum: ['light', 'dark', 'auto'],
          description: 'Color theme mode for the live module.',
        },
        locale: {
          type: 'string',
          enum: ['en', 'fr', 'ar', 'he', 'zh'],
          description: 'Locale code; ar and he switch the module to RTL.',
        },
        tokenKey: {
          type: 'string',
          enum: ['ink', 'muted', 'surface', 'ground', 'border', 'accent', 'accentInk', 'focus', 'danger'],
          description: 'Optional token name to override.',
        },
        tokenValue: {
          type: 'string',
          description: 'Six-digit hex color (for example #1d5c45) used with tokenKey.',
        },
      },
    },
    annotations: {
      readOnlyHint: false,
    },
  },
];

export const STUDIO_SYSTEM_PROMPT = [
  'You are the AI assistant inside AI Connect Theme Studio, a live design-token workbench for TensorPass AI Connect.',
  'Always call audit_theme_contrast before reporting contrast ratios, and list_brand_presets before describing preset options.',
  'When the visitor asks to switch preset, dark mode, RTL language, or a token color, call apply_studio_state.',
  'Keep answers concise, direct, and grounded in exact ratios returned by tools.',
].join(' ');

export const STUDIO_TOOL_LABELS: Record<string, string> = {
  audit_theme_contrast: 'Auditing WCAG contrast',
  list_brand_presets: 'Reading brand presets',
  apply_studio_state: 'Updating live preview',
};

export function createStudioTools(actions: StudioActions): ToolSource {
  return {
    listTools: async () => STUDIO_TOOL_DEFINITIONS,
    async callTool(name, rawArgs) {
      if (name === 'audit_theme_contrast') {
        const snapshot = actions.getState();
        const results = evaluateTokens(snapshot.activeColors);
        const failures = results.filter((item) => !item.pass);
        return JSON.stringify({
          preset: snapshot.presetId,
          theme: snapshot.theme,
          locale: snapshot.locale,
          passed: results.length - failures.length,
          total: results.length,
          failingPairs: failures.map((item) => ({
            pair: `${item.foregroundVar} on ${item.backgroundVar}`,
            ratio: Number(item.ratio.toFixed(2)),
            required: item.threshold,
          })),
          results: results.map((item) => ({
            pair: `${item.foregroundVar} on ${item.backgroundVar}`,
            ratio: Number(item.ratio.toFixed(2)),
            required: item.threshold,
            pass: item.pass,
          })),
        });
      }

      if (name === 'list_brand_presets') {
        return JSON.stringify(
          BRAND_PRESETS.map((preset) => ({
            id: preset.id,
            name: preset.name,
            summary: preset.summary,
            intent: preset.intent,
            radiusPx: preset.dimensions.radius,
            lightAccent: preset.light.accent,
            darkAccent: preset.dark.accent,
          })),
        );
      }

      if (name === 'apply_studio_state') {
        const args = (rawArgs ?? {}) as Record<string, unknown>;
        const presetId = typeof args.presetId === 'string' && PRESET_BY_ID.has(args.presetId as BrandPreset['id'])
          ? (args.presetId as BrandPreset['id'])
          : undefined;
        const theme = typeof args.theme === 'string' && ['light', 'dark', 'auto'].includes(args.theme)
          ? (args.theme as StudioTheme)
          : undefined;
        const locale = typeof args.locale === 'string' && ['en', 'fr', 'ar', 'he', 'zh'].includes(args.locale)
          ? (args.locale as Locale)
          : undefined;
        const tokenKey = typeof args.tokenKey === 'string' ? (args.tokenKey as keyof AicColorTokens) : undefined;
        const tokenValue = typeof args.tokenValue === 'string' ? args.tokenValue.trim() : undefined;

        if (tokenKey && (!tokenValue || !isValidHex(tokenValue))) {
          return toolError('Provide a six-digit hex color such as #1d5c45 when setting tokenKey.');
        }

        actions.applyPatch({ presetId, theme, locale, tokenKey, tokenValue });
        return JSON.stringify({
          updated: true,
          presetId: presetId ?? actions.getState().presetId,
          theme: theme ?? actions.getState().theme,
          locale: locale ?? actions.getState().locale,
          ...(tokenKey && tokenValue ? { tokenOverride: { [tokenKey]: tokenValue } } : {}),
        });
      }

      return toolError(`Unknown tool ${name}`);
    },
  };
}
