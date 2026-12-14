import { BrandMark } from '../kits/SketchKit';

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="shell footer-inner">
        <a className="brand-link" href="/"><BrandMark /><strong>Etalase Bima.</strong></a>
        <nav className="footer-nav" aria-label="Tautan bawah">
          <a href="/">Beranda</a>
          <a href="/katalog/">Katalog</a>
          <a href="/#tentang">Tentang</a>
          <a href="/#proses">Proses</a>
          <a href="mailto:bimachaktiadi.s@gmail.com">Email</a>
          <a href="#atas">Kembali ke atas</a>
        </nav>
        <small>© {new Date().getFullYear()} Etalase Bima</small>
      </div>
    </footer>
  );
}
