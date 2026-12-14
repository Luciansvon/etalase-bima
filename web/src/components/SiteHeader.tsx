import { useEffect, useRef, useState } from 'react';
import { ArchiveDrawerIcon, BrandMark } from '../kits/SketchKit';
import { ALL_PROJECTS } from '../data/projects';

interface SiteHeaderProps {
  currentPage: 'portfolio' | 'catalog' | 'notfound';
}

export function SiteHeader({ currentPage }: SiteHeaderProps) {
  const [menuOpen, setMenuOpen] = useState(false);
  const toggleRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!menuOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setMenuOpen(false);
        toggleRef.current?.focus();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [menuOpen]);

  return (
    <header className="site-header">
      <a className="skip-link" href="#konten-utama">Langsung ke konten utama</a>
      <div className="shell header-inner">
        <a className="brand-link" href="/" aria-label="Etalase Bima, beranda">
          <BrandMark />
          <span className="brand-text">
            <strong>Etalase Bima.</strong>
            <small>Portofolio Desain &amp; Eksperimen Kreatif</small>
          </span>
        </a>
        <div className="header-mobile-controls">
          <a
            className={`nav-catalog-quick ${currentPage === 'catalog' ? 'is-current' : ''}`}
            href="/katalog/"
            aria-current={currentPage === 'catalog' ? 'page' : undefined}
          >
            <ArchiveDrawerIcon />
            <span>Katalog</span>
          </a>
          <button type="button" className="nav-toggle" aria-expanded={menuOpen} aria-controls="nav-utama"
            ref={toggleRef} onClick={() => setMenuOpen(!menuOpen)}>
            {menuOpen ? 'Tutup ×' : 'Menu ☰'}
          </button>
        </div>
        <nav id="nav-utama" className={`site-nav ${menuOpen ? 'is-open' : ''}`}
          aria-label="Navigasi utama" onClick={() => setMenuOpen(false)}>
          <a href="/" aria-current={currentPage === 'portfolio' ? 'page' : undefined}>Beranda</a>
          <a href="/#tentang">Tentang</a>
          <a href="/#proses">Proses</a>
          <a href="/#kontak">Kontak</a>
          <a className="nav-github" href="https://github.com/Luciansvon" target="_blank" rel="noopener noreferrer" aria-label="GitHub Bima">
            <svg viewBox="0 0 24 24" width="22" height="22" fill="currentColor" aria-hidden="true">
              <path d="M12 1a11 11 0 0 0-3.48 21.44c.55.1.75-.24.75-.53v-2.06c-3.06.66-3.7-1.29-3.7-1.29-.5-1.28-1.22-1.62-1.22-1.62-1-.68.07-.67.07-.67 1.1.08 1.68 1.14 1.68 1.14.98 1.68 2.57 1.2 3.2.91.1-.71.39-1.2.7-1.48-2.44-.28-5.01-1.22-5.01-5.44 0-1.2.43-2.18 1.13-2.95-.11-.28-.49-1.4.11-2.91 0 0 .93-.3 3.03 1.13a10.45 10.45 0 0 1 5.5 0c2.1-1.43 3.03-1.13 3.03-1.13.6 1.51.22 2.63.11 2.91.7.77 1.13 1.75 1.13 2.95 0 4.23-2.57 5.16-5.02 5.43.4.34.75 1.01.75 2.04v3.04c0 .29.2.64.76.53A11 11 0 0 0 12 1Z"/>
            </svg>
          </a>
          <a
            href="/katalog/"
            className={`btn ${currentPage === 'catalog' ? 'btn-secondary' : 'btn-primary'} nav-catalog-btn`}
            aria-current={currentPage === 'catalog' ? 'page' : undefined}
          >
            <ArchiveDrawerIcon />
            <span>Katalog</span>
            <span className="nav-count">{ALL_PROJECTS.length}</span>
          </a>
        </nav>
      </div>
    </header>
  );
}
