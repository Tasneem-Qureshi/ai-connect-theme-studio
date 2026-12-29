import { useEffect, useRef } from 'react';
import { SITE_CONFIG } from '../config/site.ts';

interface HeaderProps {
  heroTheme: 'light' | 'dark';
}

export function Header({ heroTheme }: HeaderProps) {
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

  return (
    <>
      <header className="site-header" data-hero-theme={heroTheme}>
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

        <nav className="site-nav" aria-label="Primary">
          {SITE_CONFIG.navLinks.map((link) => (
            <a key={link.href} href={link.href}>
              {link.label}
            </a>
          ))}
        </nav>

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
