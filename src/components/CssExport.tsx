import { useState } from 'react';

interface CssExportProps {
  presetName: string;
  cssSnippet: string;
}

export function CssExport({ presetName, cssSnippet }: CssExportProps) {
  const [status, setStatus] = useState('');

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(cssSnippet);
      setStatus('Copied CSS tokens to clipboard.');
    } catch {
      setStatus('Clipboard blocked — select and copy the CSS block below.');
    }
    window.setTimeout(() => setStatus(''), 3200);
  };

  return (
    <section id="export" className="band" aria-labelledby="export-heading">
      <div className="band-head">
        <div>
          <h2 id="export-heading">Drop these CSS tokens into any site</h2>
          <p className="band-lead">
            Paste this block after importing @tensorpass/aiconnect-react/styles.css to theme the
            connect window and all five interface modules.
          </p>
        </div>
      </div>

      <div className="export-card">
        <div className="export-bar">
          <span>{presetName} — light &amp; dark tokens</span>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
            {status ? (
              <span className="copy-status" role="status">
                {status}
              </span>
            ) : null}
            <button type="button" className="btn-primary" onClick={handleCopy}>
              Copy CSS tokens
            </button>
          </div>
        </div>
        <pre className="export-code">
          <code>{cssSnippet}</code>
        </pre>
      </div>
    </section>
  );
}
