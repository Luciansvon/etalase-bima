import { SiteHeader } from '../components/SiteHeader';
import { SiteFooter } from '../components/SiteFooter';
import { MascotCat } from '../kits/MascotCat';

export function NotFoundPage() {
  return (
    <div className="page-shell">
      <SiteHeader currentPage="notfound" />
      <main id="konten-utama" className="notfound-main shell">
        <div className="notfound-card">
          <MascotCat
            pose="inspecting"
            className="notfound-mascot"
            label="Maskot kucing inventor memeriksa halaman yang tidak ditemukan."
          />
          <p className="mono-label">ERROR 404 · HALAMAN TIDAK DITEMUKAN</p>
          <h1>Tautan ini tidak ada di meja kerja.</h1>
          <p>
            Halaman yang kamu buka mungkin sudah dipindahkan saat redesign Etalase Bima. Kamu bisa kembali ke beranda workshop atau langsung membuka katalog proyek.
          </p>
          <div className="notfound-actions">
            <a className="btn btn-primary" href="/">
              Kembali ke Beranda
            </a>
            <a className="btn btn-secondary" href="/katalog/">
              Buka Katalog Proyek
            </a>
          </div>
        </div>
      </main>
      <SiteFooter />
    </div>
  );
}
