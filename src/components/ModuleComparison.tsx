import { SITE_CONFIG } from '../config/site.ts';

export function ModuleComparison() {
  return (
    <section id="compare" className="band" aria-labelledby="compare-heading">
      <div className="band-head">
        <div>
          <h2 id="compare-heading">{SITE_CONFIG.comparison.heading}</h2>
          <p className="band-lead">
            Every module shares the same --aic-* token contract, keyboard controls, and RTL
            mirroring across desktop and mobile viewports.
          </p>
        </div>
      </div>

      <div className="table-scroll" role="region" aria-label="Module comparison table" tabIndex={0}>
        <table className="compare-table">
          <caption className="sr-only">{SITE_CONFIG.comparison.caption}</caption>
          <thead>
            <tr>
              <th scope="col">Module</th>
              <th scope="col">Best for</th>
              <th scope="col">Desktop footprint</th>
              <th scope="col">Mobile (640px and below)</th>
              <th scope="col">Conversation memory</th>
            </tr>
          </thead>
          <tbody>
            {SITE_CONFIG.comparison.rows.map((row) => (
              <tr key={row.api}>
                <th scope="row">
                  {row.name}
                  <span className="compare-api">{row.api}</span>
                </th>
                <td>{row.bestFor}</td>
                <td>{row.desktop}</td>
                <td>{row.mobile}</td>
                <td>{row.memory}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}
