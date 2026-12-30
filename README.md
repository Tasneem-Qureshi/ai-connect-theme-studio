# AI Connect Theme Studio

A live design-token workbench for **[TensorPass AI Connect](https://github.com/tensorpass/aiconnect)** built to test all five interface modules across brand systems, light and dark themes, and right-to-left (RTL) scripts with real-time WCAG 2.2 AA contrast verification.

**Live demo:** https://tasneem-qureshi.github.io/ai-connect-theme-studio/

## What it demonstrates

- **All 5 live modules:** Switch between `AiChatInline`, `AiSearch`, `AiChatPanel`, `AiChatPopup`, and `AiChatPage` powered directly by `@tensorpass/aiconnect-react`.
- **4 WCAG 2.2 AA brand presets (light & dark):**
  - **TensorPass Default** — official tokens from `@tensorpass/aiconnect-design/tokens.css`
  - **Atelier Paper** — warm archival surfaces with forest ink and quiet botanical accent
  - **Swiss Print** — high-contrast monochrome grid, 4px radius, vermilion focus
  - **Nocturne Ledger** — precision slate and cobalt designed for financial/developer tools
- **5 locales including RTL:** English (`en`), French (`fr`), Arabic (`ar`, RTL), Hebrew (`he`, RTL), and Simplified Chinese (`zh`).
- **Live 14-pair WCAG contrast matrix:** Runs the exact luminance formula and foreground/surface pairs checked by TensorPass's own `@tensorpass/aiconnect-design` test suite (`>= 4.5:1` for text, `>= 3.0:1` for focus rings and field borders).
- **Copy-ready CSS export:** Generates clean `:root` and `[data-aic-theme='dark']` override blocks that drop directly after `@tensorpass/aiconnect-react/styles.css`.
- **Client-side AI Connect tools (BYO AI Wallet):**
  - `audit_theme_contrast` *(read-only)* — audits the active palette and returns exact pass/fail ratios.
  - `list_brand_presets` *(read-only)* — compares the four curated brand systems.
  - `apply_studio_state` *(approval-gated)* — switches preset, theme mode, locale, or token overrides right inside the live UI.

## Design system decisions

- **Typography:** `Bricolage Grotesque` + `IBM Plex Mono` + `Noto Sans Arabic` + `Noto Sans Hebrew` using **4 fluid `clamp()` font-size tokens** across the entire site.
- **Visual discipline:** Flat tonal surfaces, hairline borders, zero decorative gradients, zero blurred blobs, zero glassmorphism, and non-clipping reveal motion respecting `prefers-reduced-motion`.
- **Responsive:** Verified at `1920`, `1440`, `768`, `390`, and `360px` with zero horizontal overflow, full-screen `100svh` hero, unified Day/Night navbar toggle, aligned container rails across header/hero/bands/footer, focus-trapped mobile navigation dialog, and isolated `dir="ltr"` hex inputs inside RTL contexts.

## Local development

```bash
npm install
npm run dev      # http://localhost:5175
npm run build    # tsc --noEmit && vite build
```

No provider API keys live in this repository. All AI interactions run on each visitor's own AI Wallet or TensorPass sign-in.

Built by [Tasneem Qureshi](https://github.com/Tasneem-Qureshi).
