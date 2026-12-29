import type { ContrastResult } from '../utils/contrast.ts';

interface ContrastMatrixProps {
  results: ContrastResult[];
  activeMode: 'light' | 'dark';
}

export function ContrastMatrix({ results, activeMode }: ContrastMatrixProps) {
  const passedCount = results.filter((item) => item.pass).length;
  const allPassed = passedCount === results.length;

  return (
    <section id="contrast" className="band" aria-labelledby="contrast-heading">
      <div className="band-head">
        <div>
          <h2 id="contrast-heading">
            Live WCAG 2.2 contrast check for every token pair
          </h2>
          <p className="band-lead">
            Evaluates the exact 14 foreground and surface pairs checked by TensorPass&apos;s own
            design package test in {activeMode} mode.
          </p>
        </div>
        <div className="contrast-summary" data-ok={allPassed ? 'true' : 'false'} role="status">
          {passedCount} / {results.length} {allPassed ? 'AA passing' : 'pairs need adjustment'}
        </div>
      </div>

      <div className="contrast-grid">
        {results.map((item) => (
          <div key={item.id} className="contrast-item">
            <div
              className="contrast-sample"
              style={{
                backgroundColor: item.backgroundHex,
                color: item.foregroundHex,
              }}
            >
              <span>{item.kind === 'Text' ? 'Aa' : 'Border'}</span>
              <span>{item.ratio.toFixed(2)}:1</span>
            </div>
            <div className="contrast-meta">
              <span>
                {item.foregroundVar} / {item.backgroundVar}
              </span>
              <span className="contrast-badge" data-pass={item.pass ? 'true' : 'false'}>
                {item.pass ? 'PASS' : 'FAIL'} ({item.threshold.toFixed(1)})
              </span>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
