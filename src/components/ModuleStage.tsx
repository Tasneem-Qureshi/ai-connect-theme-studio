import type { CSSProperties } from 'react';
import type { ToolSource } from '@tensorpass/aiconnect';
import {
  AiChatInline,
  AiChatPage,
  AiChatPanel,
  AiChatPopup,
  AiSearch,
  ConnectButton,
  useAiConnect,
} from '@tensorpass/aiconnect-react';
import type { ChatTurn } from '@tensorpass/aiconnect-react';
import type { StudioLocaleConfig } from '../data/locales.ts';
import { STUDIO_SYSTEM_PROMPT, STUDIO_TOOL_LABELS } from '../tools/studioTools.ts';
import type { StudioModule, StudioTheme } from '../tools/studioTools.ts';

interface ModuleStageProps {
  moduleType: StudioModule;
  theme: StudioTheme;
  locale: StudioLocaleConfig;
  inlineVars: Record<string, string>;
  tools: ToolSource;
  overlayOpen: boolean;
  onOverlayOpenChange: (open: boolean) => void;
}

function renderContrastResults(turn: ChatTurn) {
  const auditCall = turn.tools.find((tool) => tool.call.name === 'audit_theme_contrast');
  if (!auditCall || !auditCall.result) {
    return null;
  }
  try {
    const parsed = JSON.parse(auditCall.result) as {
      passed?: number;
      total?: number;
      failingPairs?: Array<{ pair: string; ratio: number; required: number }>;
    };
    if (typeof parsed.passed !== 'number' || typeof parsed.total !== 'number') {
      return null;
    }
    return (
      <div className="contrast-tool-card">
        <strong>
          WCAG audit: {parsed.passed}/{parsed.total} pairs passing
        </strong>
        {parsed.failingPairs && parsed.failingPairs.length > 0 ? (
          <ul>
            {parsed.failingPairs.map((fail) => (
              <li key={fail.pair}>
                {fail.pair}: {fail.ratio}:1 (needs {fail.required}:1)
              </li>
            ))}
          </ul>
        ) : (
          <p>All text, focus, and border tokens meet WCAG 2.2 AA thresholds.</p>
        )}
      </div>
    );
  } catch {
    return null;
  }
}

export function ModuleStage({
  moduleType,
  theme,
  locale,
  inlineVars,
  tools,
  overlayOpen,
  onOverlayOpenChange,
}: ModuleStageProps) {
  const { state, client } = useAiConnect();

  const sharedModuleProps = {
    system: STUDIO_SYSTEM_PROMPT,
    tools,
    intro: locale.intro,
    placeholder: locale.placeholder,
    suggestions: locale.suggestions,
    toolLabels: STUDIO_TOOL_LABELS,
    approval: 'ask' as const,
    credit: true,
    renderToolResults: renderContrastResults,
  };

  return (
    <div
      className="stage-card"
      data-aic-theme={theme}
      dir={locale.dir}
      lang={locale.code}
      style={inlineVars as CSSProperties}
    >
      <div className="stage-host-bar">
        <div className="stage-host-copy">
          <h3>{locale.stageTitle}</h3>
          <p>{locale.stageBody}</p>
        </div>

        <div className="stage-connection">
          {state.status === 'connected' ? (
            <>
              <span>
                {state.providerName}
                {state.model ? ` (${state.model})` : ''}
              </span>
              <button
                type="button"
                className="btn-secondary"
                onClick={() => client.disconnect()}
              >
                {state.account ? 'Sign out' : 'Disconnect'}
              </button>
            </>
          ) : (
            <ConnectButton />
          )}
        </div>
      </div>

      <div className="stage-module-slot">
        {moduleType === 'inline' ? <AiChatInline {...sharedModuleProps} /> : null}
        {moduleType === 'search' ? <AiSearch {...sharedModuleProps} /> : null}

        {moduleType === 'panel' || moduleType === 'popup' || moduleType === 'page' ? (
          <div className="overlay-callout">
            <p>
              {moduleType === 'panel'
                ? 'Side panel docks to the inline-end edge (flips automatically in Arabic and Hebrew RTL) and takes full screen on phones.'
                : moduleType === 'popup'
                  ? 'Popup floats in the corner over any site layout and expands to full screen at 640px and below.'
                  : 'Full page renders a dedicated reading workspace centered around a 760px column.'}
            </p>
            <button
              type="button"
              className="btn-primary"
              onClick={() => onOverlayOpenChange(true)}
            >
              Open live {moduleType === 'panel' ? 'side panel' : moduleType === 'popup' ? 'popup' : 'full page'}
            </button>

            {moduleType === 'panel' ? (
              <AiChatPanel
                {...sharedModuleProps}
                open={overlayOpen}
                onOpenChange={onOverlayOpenChange}
                hideLauncher
              />
            ) : null}
            {moduleType === 'popup' ? (
              <AiChatPopup
                {...sharedModuleProps}
                open={overlayOpen}
                onOpenChange={onOverlayOpenChange}
                hideLauncher
              />
            ) : null}
            {moduleType === 'page' ? (
              <AiChatPage
                {...sharedModuleProps}
                open={overlayOpen}
                onOpenChange={onOverlayOpenChange}
                hideLauncher
              />
            ) : null}
          </div>
        ) : null}
      </div>
    </div>
  );
}
