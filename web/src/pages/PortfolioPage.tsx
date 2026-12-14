import { StudioDesk } from '../components/StudioDesk';
import { ChairStudy } from '../components/ChairStudy';
import { SiteHeader } from '../components/SiteHeader';
import { SiteFooter } from '../components/SiteFooter';
import { Artwork } from '../components/Artwork';
import { BrandMark, SectionMark } from '../kits/SketchKit';

const steps = [
  ['idea', 'Ideasi', 'Kenali kebutuhan pengguna.'],
  ['plan', 'Perancangan', 'Gambar bentuk dan ukurannya.'],
  ['sample', 'Prototipe', 'Uji bahan dan sambungan.'],
  ['result', 'Realisasi', 'Rakit dan coba hasilnya.'],
] as const;

export function PortfolioPage() {
  return (
    <div className="page-shell">
      <SiteHeader currentPage="portfolio" />
      <main id="konten-utama">
        <section className="desk" aria-labelledby="hero-title">
          <StudioDesk />
          <div className="intro">
            <p className="eyebrow">Desain <SectionMark /> Produk <SectionMark /> 3D <SectionMark /> AI</p>
            <h1 id="hero-title">Mengubah<br />Ide Menjadi<br /><em>Karya Nyata.</em></h1>
            <p>Saya Bima. Saya merancang furnitur dan membuat plugin SketchUp serta alat bantu AI untuk pekerjaan di studio dan bengkel.</p>
            <div className="actions">
              <a className="btn btn-primary" href="#catatan">Coba Sketsa <span aria-hidden="true">↓</span></a>
              <a className="btn btn-secondary" href="/katalog/"><BrandMark /> Jelajahi Katalog</a>
            </div>
          </div>
        </section>
        <div className="spread shell">
          <section className="about" id="tentang">
            <h2><i>01 <SectionMark /></i> Tentang<br />Saya</h2>
            <p>Saya mahasiswa Desain Furnitur yang suka menguji ide lewat sketsa, model 3D, dan prototipe.</p>
            <ul>
              <li>Desain produk &amp; furnitur</li>
              <li>Pemodelan 3D</li>
              <li>Plugin SketchUp &amp; AI</li>
              <li>Prototipe &amp; fabrikasi</li>
            </ul>
            <a className="ink-link" href="https://github.com/Luciansvon" target="_blank" rel="noopener noreferrer">GitHub Bima ↗</a>
            <Artwork panel="walk" />
          </section>
          <section className="notebook" id="catatan">
            <h2><i>02 <SectionMark /></i> Catatan Desain</h2>
            <ChairStudy />
          </section>
        </div>
        <section className="process shell" id="proses">
          <h2><i>03 <SectionMark /></i> Proses <br />Berkarya</h2>
          <ol>{steps.map(([art, title, caption]) => (
            <li key={art}><Artwork panel={art} /><strong>{title}</strong><p>{caption}</p></li>
          ))}</ol>
        </section>
        <section className="contact" id="kontak">
          <Artwork panel="nap" />
          <h2>Mari<br />Berkolaborasi.</h2>
          <div>
            <p>Punya ide furnitur atau alat bantu desain? Diskusikan dengan saya di GitHub.</p>
            <a href="https://github.com/Luciansvon" target="_blank" rel="noopener noreferrer" className="btn">Hubungi Saya ↗</a>
          </div>
          <Artwork panel="chalk" />
        </section>
      </main>
      <SiteFooter />
    </div>
  );
}
