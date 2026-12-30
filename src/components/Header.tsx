import { useEffect, useRef } from 'react';
import { SITE_CONFIG } from '../config/site.ts';

interface HeaderProps {
  siteTheme: 'light' | 'dark';
  onToggleSiteTheme: () => void;
}

export function Header({ siteTheme, onToggleSiteTheme }: HeaderProps) {
  const dialogRef = useRef<HTMLDialogElement | null>(null);
  const triggerRef = useRef<HTMLButtonElement | null>(null);

  const openMenu = () => {
    const dialog = dialogRef.current;
    if (dialog && !dialog.open) {
      dialog.showModal();
    }
  };

  const closeMenu = () => {
    const dialog = dialogRef.current;
    if (dialog && dialog.open) {
      dialog.close();
      triggerRef.current?.focus();
    }
  };

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) {
      return;
    }
    const onCancel = (event: Event) => {
      event.preventDefault();
      closeMenu();
    };
    dialog.addEventListener('cancel', onCancel);
    return () => dialog.removeEventListener('cancel', onCancel);
  }, []);

  const isDark = siteTheme === 'dark';

  return (
    <>
      <header className="site-header">
        <div className="site-header-inner">
          <div className="site-header-bar">
            <a href="#top" className="brand-link">
              <svg
                className="brand-mark"
                viewBox="0 0 24 24"
                fill="none"
                aria-hidden="true"
              >
                <rect x="2" y="2" width="9" height="9" rx="1.5" fill="currentColor" />
                <rect x="13" y="2" width="9" height="9" rx="1.5" stroke="currentColor" strokeWidth="1.75" />
                <rect x="2" y="13" width="9" height="9" rx="1.5" stroke="currentColor" strokeWidth="1.75" />
                <rect x="13" y="13" width="9" height="9" rx="1.5" fill="currentColor" />
              </svg>
              <span>{SITE_CONFIG.brandName}</span>
            </a>

            <div className="header-actions">
              <nav className="site-nav" aria-label="Primary">
                {SITE_CONFIG.navLinks.map((link) => (
                  <a key={link.href} href={link.href}>
                    {link.label}
                  </a>
                ))}
              </nav>

              <button
                type="button"
                className="theme-toggle-btn"
                aria-pressed={isDark}
                aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
                title={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
                onClick={onToggleSiteTheme}
              >
                {isDark ? (
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <circle cx="12" cy="12" r="4.5" />
                    <path d="M12 2.5v2.2M12 19.3v2.2M4.9 4.9l1.6 1.6M17.5 17.5l1.6 1.6M2.5 12h2.2M19.3 12h2.2M4.9 19.1l1.6-1.6M17.5 6.5l1.6-1.6" />
                  </svg>
                ) : (
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M20.5 14.5A8.5 8.5 0 0 1 9.5 3.5a8.5 8.5 0 1 0 11 11Z" />
                  </svg>
                )}
              </button>

              <button
                ref={triggerRef}
                type="button"
                className="menu-toggle"
                aria-haspopup="dialog"
                aria-controls="mobile-nav-dialog"
                onClick={openMenu}
              >
                Menu
              </button>
            </div>
          </div>
        </div>
      </header>

      <dialog
        id="mobile-nav-dialog"
        ref={dialogRef}
        className="mobile-menu-dialog"
        aria-label="Site navigation"
      >
        <div className="mobile-menu-top">
          <span className="brand-link">{SITE_CONFIG.brandName}</span>
          <button type="button" className="mobile-menu-close" onClick={closeMenu}>
            Close
          </button>
        </div>
        <ul className="mobile-menu-list">
          {SITE_CONFIG.navLinks.map((link) => (
            <li key={link.href}>
              <a href={link.href} onClick={closeMenu}>
                {link.label}
              </a>
            </li>
          ))}
        </ul>
      </dialog>
    </>
  );
}
