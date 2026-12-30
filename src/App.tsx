import { useEffect, useMemo, useRef, useState } from 'react';
import { AiConnect } from '@tensorpass/aiconnect';
import { AiConnectProvider } from '@tensorpass/aiconnect-react';
import type { Locale } from '@tensorpass/aiconnect-react';
import { resolveSiteKey } from './config/site.ts';
import { ContrastMatrix } from './components/ContrastMatrix.tsx';
import { CssExport } from './components/CssExport.tsx';
import { Footer } from './components/Footer.tsx';
import { Header } from './components/Header.tsx';
import { Hero } from './components/Hero.tsx';
import { ModuleComparison } from './components/ModuleComparison.tsx';
import { ModuleStage } from './components/ModuleStage.tsx';
import { TokenEditor } from './components/TokenEditor.tsx';
import { LOCALE_BY_CODE, STUDIO_LOCALES } from './data/locales.ts';
import { BRAND_PRESETS, PRESET_BY_ID } from './data/presets.ts';
import type { AicColorTokens, AicDimensionTokens, BrandPreset } from './data/presets.ts';
import { createStudioTools } from './tools/studioTools.ts';
import type { StudioModule, StudioStateSnapshot, StudioTheme } from './tools/studioTools.ts';
import { buildCssSnippet, evaluateTokens, toInlineStyleVars } from './utils/contrast.ts';

const MODULES: ReadonlyArray<{ id: StudioModule; label: string }> = [
  { id: 'inline', label: 'Inline' },
  { id: 'search', label: 'Search' },
  { id: 'panel', label: 'Side panel' },
  { id: 'popup', label: 'Popup' },
  { id: 'page', label: 'Full page' },
];

const THEMES: ReadonlyArray<{ id: StudioTheme; label: string }> = [
  { id: 'light', label: 'Light' },
  { id: 'dark', label: 'Dark' },
  { id: 'auto', label: 'Auto' },
];

function useSystemPrefersDark(): boolean {
  const [prefersDark, setPrefersDark] = useState(() =>
    window.matchMedia('(prefers-color-scheme: dark)').matches,
  );
  useEffect(() => {
    const query = window.matchMedia('(prefers-color-scheme: dark)');
    const listener = (event: MediaQueryListEvent) => setPrefersDark(event.matches);
    query.addEventListener('change', listener);
    return () => query.removeEventListener('change', listener);
  }, []);
  return prefersDark;
}

export function App() {
  const [siteTheme, setSiteTheme] = useState<'light' | 'dark'>('light');
  const [presetId, setPresetId] = useState<BrandPreset['id']>('atelier');
  const [theme, setTheme] = useState<StudioTheme>('light');
  const [localeCode, setLocaleCode] = useState<Locale>('en');
  const [moduleType, setModuleType] = useState<StudioModule>('inline');
  const [overlayOpen, setOverlayOpen] = useState(false);

  const basePreset = PRESET_BY_ID.get(presetId) ?? BRAND_PRESETS[0];
  const [lightTokens, setLightTokens] = useState<AicColorTokens>(() => ({ ...basePreset.light }));
  const [darkTokens, setDarkTokens] = useState<AicColorTokens>(() => ({ ...basePreset.dark }));
  const [dimensions, setDimensions] = useState<AicDimensionTokens>(() => ({ ...basePreset.dimensions }));

  const systemDark = useSystemPrefersDark();
  const effectiveMode: 'light' | 'dark' = theme === 'auto' ? (systemDark ? 'dark' : 'light') : theme;
  const activeColors = effectiveMode === 'dark' ? darkTokens : lightTokens;
  const activeLocale = LOCALE_BY_CODE.get(localeCode) ?? STUDIO_LOCALES[0];

  useEffect(() => {
    document.documentElement.dataset.siteTheme = siteTheme;
  }, [siteTheme]);

  const toggleSiteTheme = () => {
    const nextTheme: 'light' | 'dark' = siteTheme === 'light' ? 'dark' : 'light';
    setSiteTheme(nextTheme);
    setTheme(nextTheme);
  };

  const client = useMemo(
    () =>
      new AiConnect({
        siteKey: resolveSiteKey(),
        signInCallback: './callback.html',
      }),
    [],
  );

  const applyPreset = (nextId: BrandPreset['id']) => {
    const nextPreset = PRESET_BY_ID.get(nextId) ?? BRAND_PRESETS[0];
    setPresetId(nextPreset.id);
    setLightTokens({ ...nextPreset.light });
    setDarkTokens({ ...nextPreset.dark });
    setDimensions({ ...nextPreset.dimensions });
  };

  // Sync overlay modules (Panel/Popup/Page) with active tokens, theme, and RTL direction on :root.
  const inlineVars = useMemo(() => toInlineStyleVars(activeColors, dimensions), [activeColors, dimensions]);

  useEffect(() => {
    const root = document.documentElement;
    if (overlayOpen) {
      root.dataset.aicTheme = theme;
      root.dir = activeLocale.dir;
      root.lang = activeLocale.code;
      for (const [key, value] of Object.entries(inlineVars)) {
        root.style.setProperty(key, value);
      }
      return () => {
        delete root.dataset.aicTheme;
        root.dir = 'ltr';
        root.lang = 'en';
        for (const key of Object.keys(inlineVars)) {
          root.style.removeProperty(key);
        }
      };
    }
    return undefined;
  }, [overlayOpen, theme, activeLocale, inlineVars]);

  const snapshotRef = useRef<StudioStateSnapshot>({
    presetId,
    theme,
    locale: localeCode,
    module: moduleType,
    activeColors,
  });
  snapshotRef.current = {
    presetId,
    theme,
    locale: localeCode,
    module: moduleType,
    activeColors,
  };

  const tools = useMemo(
    () =>
      createStudioTools({
        getState: () => snapshotRef.current,
        applyPatch: (patch) => {
          if (patch.presetId) {
            applyPreset(patch.presetId);
          }
          if (patch.theme) {
            setTheme(patch.theme);
          }
          if (patch.locale) {
            setLocaleCode(patch.locale);
          }
          if (patch.tokenKey && patch.tokenValue) {
            const key = patch.tokenKey;
            const value = patch.tokenValue;
            if (snapshotRef.current.theme === 'dark') {
              setDarkTokens((prev) => ({ ...prev, [key]: value }));
            } else {
              setLightTokens((prev) => ({ ...prev, [key]: value }));
            }
          }
        },
      }),
    [],
  );

  const handleChangeColor = (key: keyof AicColorTokens, value: string) => {
    if (effectiveMode === 'dark') {
      setDarkTokens((prev) => ({ ...prev, [key]: value }));
    } else {
      setLightTokens((prev) => ({ ...prev, [key]: value }));
    }
  };

  const handleChangeDimension = (key: keyof AicDimensionTokens, value: number) => {
    setDimensions((prev) => ({ ...prev, [key]: value }));
  };

  const contrastResults = useMemo(() => evaluateTokens(activeColors), [activeColors]);
  const cssSnippet = useMemo(
    () => buildCssSnippet(basePreset, lightTokens, darkTokens, dimensions),
    [basePreset, lightTokens, darkTokens, dimensions],
  );

  return (
    <AiConnectProvider client={client} locale={localeCode}>
      <Header siteTheme={siteTheme} onToggleSiteTheme={toggleSiteTheme} />

      <main>
        <Hero siteTheme={siteTheme} />

        <section id="studio" className="band" aria-labelledby="studio-heading">
          <div className="band-head">
            <div>
              <h2 id="studio-heading">Preview all five modules on live design tokens</h2>
              <p className="band-lead">
                Switch brand presets, light and dark modes, and RTL scripts to inspect real
                TensorPass components side by side.
              </p>
            </div>
          </div>

          <div className="toolbar" role="region" aria-label="Theme studio controls">
            <div className="toolbar-group" role="group" aria-label="Brand preset">
              <span className="toolbar-label">Preset</span>
              {BRAND_PRESETS.map((preset) => (
                <button
                  key={preset.id}
                  type="button"
                  className="pill-btn"
                  aria-pressed={preset.id === presetId}
                  onClick={() => applyPreset(preset.id)}
                >
                  {preset.name}
                </button>
              ))}
            </div>

            <div className="toolbar-group" role="group" aria-label="Module">
              <span className="toolbar-label">Module</span>
              {MODULES.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  className="pill-btn"
                  aria-pressed={item.id === moduleType}
                  onClick={() => {
                    setOverlayOpen(false);
                    setModuleType(item.id);
                  }}
                >
                  {item.label}
                </button>
              ))}
            </div>

            <div className="toolbar-group" role="group" aria-label="Color theme">
              <span className="toolbar-label">Theme</span>
              {THEMES.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  className="pill-btn"
                  aria-pressed={item.id === theme}
                  onClick={() => setTheme(item.id)}
                >
                  {item.label}
                </button>
              ))}
            </div>

            <div className="toolbar-group" role="group" aria-label="Language and direction">
              <span className="toolbar-label">Locale</span>
              {STUDIO_LOCALES.map((item) => (
                <button
                  key={item.code}
                  type="button"
                  className="pill-btn"
                  aria-pressed={item.code === localeCode}
                  aria-label={item.label}
                  onClick={() => setLocaleCode(item.code)}
                >
                  {item.shortLabel}
                  {item.dir === 'rtl' ? ' RTL' : ''}
                </button>
              ))}
            </div>
          </div>

          <div className="workbench-grid">
            <TokenEditor
              preset={basePreset}
              activeMode={effectiveMode}
              tokens={activeColors}
              dimensions={dimensions}
              onChangeColor={handleChangeColor}
              onChangeDimension={handleChangeDimension}
              onReset={() => applyPreset(presetId)}
            />

            <ModuleStage
              moduleType={moduleType}
              theme={theme}
              locale={activeLocale}
              inlineVars={inlineVars}
              tools={tools}
              overlayOpen={overlayOpen}
              onOverlayOpenChange={setOverlayOpen}
            />
          </div>
        </section>

        <ContrastMatrix results={contrastResults} activeMode={effectiveMode} />
        <ModuleComparison />
        <CssExport presetName={basePreset.name} cssSnippet={cssSnippet} />
      </main>

      <Footer />
    </AiConnectProvider>
  );
}
