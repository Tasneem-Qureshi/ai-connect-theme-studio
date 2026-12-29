import { SITE_CONFIG } from '../config/site.ts';
import type { HeroScene } from '../config/site.ts';

interface HeroProps {
  scenes: HeroScene[];
  activeSceneId: HeroScene['id'];
  onSelectScene: (id: HeroScene['id']) => void;
}

export function Hero({ scenes, activeSceneId, onSelectScene }: HeroProps) {
  const activeScene = scenes.find((scene) => scene.id === activeSceneId) ?? scenes[0];

  return (
    <section
      id="top"
      className="hero"
      data-hero-theme={activeScene.theme}
      aria-label="AI Connect Theme Studio introduction"
    >
      {scenes.map((scene) => (
        <div
          key={scene.id}
          className={`hero-backdrop hero-backdrop--${scene.id}`}
          data-active={scene.id === activeScene.id ? 'true' : 'false'}
          aria-hidden="true"
        />
      ))}

      <div className="hero-frame-lines" aria-hidden="true" />

      <div className="hero-content">
        <h1 className="hero-headline reveal">{SITE_CONFIG.hero.headline}</h1>

        <div className="hero-action reveal reveal-delay-1">
          <p className="hero-supporting">{SITE_CONFIG.hero.supporting}</p>
          <a href="#studio" className="btn-primary">
            {SITE_CONFIG.primaryCta}
          </a>
        </div>
      </div>

      <div className="hero-bottom reveal reveal-delay-2">
        <div className="surface-switch" role="group" aria-label="Hero surface background">
          {scenes.map((scene) => (
            <button
              key={scene.id}
              type="button"
              className="surface-btn"
              aria-pressed={scene.id === activeScene.id}
              aria-label={scene.ariaLabel}
              onClick={() => onSelectScene(scene.id)}
            >
              <span>{scene.label}</span>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
