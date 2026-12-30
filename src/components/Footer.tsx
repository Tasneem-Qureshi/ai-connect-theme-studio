import { SITE_CONFIG } from '../config/site.ts';

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="footer-container">
        <div className="footer-inner">
          <div>
            <strong>{SITE_CONFIG.brandName}</strong>
            <p className="footer-summary">{SITE_CONFIG.footer.summary}</p>
          </div>

          <ul className="footer-links">
            {SITE_CONFIG.footer.links.map((link) => (
              <li key={link.href}>
                <a href={link.href} target="_blank" rel="noreferrer">
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <p className="footer-note">
          No provider API keys live on this page. AI features run on each visitor&apos;s own AI
          Wallet or TensorPass sign-in.
        </p>
      </div>
    </footer>
  );
}
