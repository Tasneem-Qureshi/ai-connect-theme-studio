import { SITE_CONFIG } from '../config/site.ts';

interface HeroProps {
  siteTheme: 'light' | 'dark';
}

export function Hero({ siteTheme }: HeroProps) {
  return (
    <section
      id="top"
      className="hero"
      aria-label="AI Connect Theme Studio introduction"
    >
      <div
        className="hero-backdrop hero-backdrop--light"
        data-active={siteTheme === 'light' ? 'true' : 'false'}
        aria-hidden="true"
      />
      <div
        className="hero-backdrop hero-backdrop--dark"
        data-active={siteTheme === 'dark' ? 'true' : 'false'}
        aria-hidden="true"
      />

      <div className="hero-content">
        <h1 className="hero-headline reveal">{SITE_CONFIG.hero.headline}</h1>

        <div className="hero-action reveal reveal-delay-1">
          <p className="hero-supporting">{SITE_CONFIG.hero.supporting}</p>
          <a href="#studio" className="btn-primary">
            {SITE_CONFIG.primaryCta}
          </a>
        </div>
      </div>
    </section>
  );
}
