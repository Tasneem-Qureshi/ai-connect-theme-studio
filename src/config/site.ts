export const DEFAULT_SITE_KEY = 'tpk_YJH048nnLTBr0uLjPhRJph12';

export function resolveSiteKey(): string {
  const fromQuery = new URLSearchParams(window.location.search).get('siteKey')?.trim();
  if (fromQuery) {
    return fromQuery;
  }
  const fromEnv = (import.meta.env.VITE_TENSORPASS_SITE_KEY as string | undefined)?.trim();
  return fromEnv || DEFAULT_SITE_KEY;
}

export interface HeroScene {
  id: 'paper' | 'blueprint' | 'charcoal';
  label: string;
  ariaLabel: string;
  theme: 'light' | 'dark';
  caption: string;
}

export const SITE_CONFIG = {
  brandName: 'AI Connect Studio',
  primaryCta: 'Open the theme studio',
  navLinks: [
    { href: '#studio', label: 'Studio' },
    { href: '#contrast', label: 'Contrast' },
    { href: '#compare', label: 'Compare' },
    { href: '#export', label: 'Export' },
  ],
  hero: {
    headline: 'Theme every AI Connect module with verified contrast',
    supporting:
      'Test presets, light and dark modes, and RTL layouts on your own AI account, then copy clean CSS tokens.',
    scenes: [
      {
        id: 'paper',
        label: '01',
        ariaLabel: 'Show background 1: Warm daylight drafting grid',
        theme: 'light',
        caption: 'Daylight paper',
      },
      {
        id: 'charcoal',
        label: '02',
        ariaLabel: 'Show background 2: Low-glare darkroom surface',
        theme: 'dark',
        caption: 'Darkroom slate',
      },
      {
        id: 'blueprint',
        label: '03',
        ariaLabel: 'Show background 3: Architectural stone ruled sheet',
        theme: 'light',
        caption: 'Stone ruled sheet',
      },
    ] as HeroScene[],
  },
  comparison: {
    heading: 'Pick the right module for each page slot',
    caption: 'Comparison of the five TensorPass AI Connect interface modules',
    rows: [
      {
        name: 'Side panel',
        api: 'AiChatPanel',
        bestFor: 'Docs, dashboards, and long pages where visitors read while asking.',
        desktop: 'Docks to inline-end edge, 420px wide (--aic-panel-width). Page stays usable.',
        mobile: 'Takes the full viewport at 640px and below.',
        memory: 'Keeps conversation across page loads.',
      },
      {
        name: 'Popup',
        api: 'AiChatPopup',
        bestFor: 'Adding AI to any existing site without changing layout.',
        desktop: 'Floating corner window, 400 x 640px (--aic-popup-width, --aic-popup-height).',
        mobile: 'Expands to the full viewport at 640px and below.',
        memory: 'Keeps conversation across page loads.',
      },
      {
        name: 'Inline',
        api: 'AiChatInline',
        bestFor: 'A product finder or guided workspace placed directly in page flow.',
        desktop: 'Sits inside your layout container, 560px tall (--aic-inline-height).',
        mobile: 'Fills container width naturally with stacked composer.',
        memory: 'Keeps conversation in the same tab.',
      },
      {
        name: 'Full page',
        api: 'AiChatPage',
        bestFor: 'A dedicated assistant view or an AI mode entered on purpose.',
        desktop: 'Full overlay with a 760px reading column (--aic-page-width).',
        mobile: 'Full viewport reading experience with thumb-reachable composer.',
        memory: 'Keeps conversation across page loads.',
      },
      {
        name: 'Search bar',
        api: 'AiSearch',
        bestFor: 'Shops, catalogues, and help centres where visitors expect direct answers.',
        desktop: 'Replaces or sits beside the search input; expands on query.',
        mobile: 'Single full-width input with responsive answer sheet.',
        memory: 'Stateless between pages; fresh query each time.',
      },
    ],
  },
  footer: {
    summary:
      'An independent design-token studio built with @tensorpass/aiconnect to test real modules across brands, dark mode, and RTL.',
    links: [
      { label: 'AI Connect on GitHub', href: 'https://github.com/tensorpass/aiconnect' },
      { label: 'TensorPass docs', href: 'https://tensorpass.app/docs' },
      { label: 'Design tokens package', href: 'https://www.npmjs.com/package/@tensorpass/aiconnect-design' },
      { label: 'Built by Tasneem Qureshi', href: 'https://github.com/Tasneem-Qureshi' },
    ],
  },
};
