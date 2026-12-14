import { StudioDesk } from '../components/StudioDesk';
import { ChairStudy } from '../components/ChairStudy';
import { SiteHeader } from '../components/SiteHeader';
import { SiteFooter } from '../components/SiteFooter';
import { Artwork } from '../components/Artwork';
import {
  ArchiveDrawerIcon,
  DraftingCompassIcon,
  EmailEnvelopeIcon,
  ProcessConnector,
  SectionMark,
} from '../kits/SketchKit';
import { ALL_TECHNOLOGIES, getCatalogSummary } from '../data/projects';

const portalArchiveImg = new URL('../art/portal-archive.webp', import.meta.url).href;
const bimaProfileImg = new URL('../art/bima-profile.webp', import.meta.url).href;
const flmpiDocImg = new URL('../art/flmpi-doc.webp', import.meta.url).href;

const steps = [
  ['idea', 'Ideasi', 'Kenali kebutuhan pengguna dan temukan celah masalahnya.'],
  ['plan', 'Perancangan', 'Gambar bentuk, proporsi sambungan, dan ukuran teknisnya.'],
  ['sample', 'Prototipe', 'Uji bahan, model 3D, atau fungsi plugin di meja kerja.'],
  ['result', 'Realisasi', 'Rapikan dokumentasi dan sajikan hasilnya di katalog.'],
] as const;

export function PortfolioPage() {
  const summary = getCatalogSummary();

  return (
    <div className="page-shell">
      <SiteHeader currentPage="portfolio" />
      <main id="konten-utama">
        <section className="desk" aria-labelledby="hero-title">
          <StudioDesk />
          <div className="intro">
            <p className="eyebrow">Desain Furnitur · Model 3D · Plugin · AI</p>
            <h1 id="hero-title">Mengubah<br />Ide Menjadi<br /><em>Karya Nyata.</em></h1>
            <p>
              Saya Bima Chakti Adi Surya. Mahasiswa Desain Furnitur Polifurneka Kendal yang membuat model 3D, plugin SketchUp, dan alat bantu AI untuk kerja studio.
            </p>
            <div className="actions">
              <a className="btn btn-primary" href="/katalog/">
                <ArchiveDrawerIcon />
                <span>Jelajahi Katalog ({summary.totalProjects} Karya)</span>
                <span aria-hidden="true">→</span>
              </a>
              <a className="btn btn-secondary" href="#catatan">Coba Sketsa</a>
            </div>
          </div>
        </section>

        <section className="portal-band" id="katalog-portal" aria-labelledby="portal-heading">
          <div className="shell portal-grid">
            <figure className="portal-media">
              <img
                className="portal-art"
                src={portalArchiveImg}
                width={960}
                height={600}
                alt="Ilustrasi maskot kucing membuka laci arsip blueprint furnitur dan blok sambungan kayu."
                decoding="async"
              />
            </figure>
            <div className="portal-copy">
              <h2 id="portal-heading"><i>01 <SectionMark /></i> Ruang<br />Katalog Karya</h2>
              <p className="portal-lead">
                Saat ini tersedia {summary.totalProjects} karya terdokumentasi di halaman katalog: {summary.pluginCount} plugin SketchUp ({summary.availablePluginCount} siap unduh RBZ, {summary.heldPluginCount} ditahan audit) dan {summary.aiSkillCount} skill AI.
              </p>
              <div className="portal-doors">
                <a className="portal-door" href="/katalog/?kategori=Plugins">
                  <strong>Plugin SketchUp</strong>
                  <span>{summary.pluginCount} ekstensi Ruby · {summary.availablePluginCount} berkas RBZ</span>
                </a>
                <a className="portal-door" href="/katalog/?kategori=AI+Skills">
                  <strong>Skill AI &amp; Otomasi</strong>
                  <span>{summary.aiSkillCount} modul audit &amp; riset · plus 1 jembatan MCP</span>
                </a>
              </div>
              <p className="portal-soon">
                Kategori Model 3D, Motion Graphics, dan Desain Furnitur disiapkan menyusul begitu arsip proyek nyata selesai dirapikan.
              </p>
              <div className="actions">
                <a className="btn btn-primary" href="/katalog/">Buka Katalog Lengkap ({summary.totalProjects} Karya)</a>
                <a className="ink-link" href="/katalog/?kategori=Plugins#karya-sketchup-mcp">Lihat Karya Unggulan</a>
              </div>
            </div>
          </div>
        </section>

        <section className="about-stage shell" id="tentang" aria-labelledby="about-heading">
          <div className="about-copy">
            <h2 id="about-heading"><i>02 <SectionMark /></i> Tentang<br />Bima</h2>
            <p className="about-lead">
              Saya Bima Chakti Adi Surya, mahasiswa Desain Furnitur di Politeknik Industri Furnitur dan Pengolahan Kayu (Polifurneka) Kendal. Saya terbiasa menjembatani gambar teknik furnitur, pemodelan 3D, dan alat bantu AI.
            </p>
            <div className="bio-grid">
              <article className="bio-card">
                <h3>Magang 10 Bulan Divisi R&amp;D · Pijar Sukma Furnitur</h3>
                <p>Membantu pembuatan model 3D SketchUp untuk pengembangan produk serta mendukung persiapan teknis di studio foto furnitur.</p>
              </article>
              <article className="bio-card">
                <h3>Polifurneka Kendal &amp; Anggota FLMPI</h3>
                <p>Menjalani studi desain furnitur sambil aktif berjejaring di Forum Lembaga Mahasiswa Perindustrian Indonesia (FLMPI) lingkungan Kemenperin.</p>
              </article>
            </div>
            <ul className="about-list">
              <li>Desain furnitur &amp; pemodelan 3D SketchUp</li>
              <li>Pengembangan plugin Ruby &amp; eksplorasi alat bantu AI</li>
              <li>Pemecahan masalah teknis &amp; pencarian ide segar</li>
              <li>Dukungan produksi visual studio foto &amp; prototipe</li>
            </ul>
            <p className="about-hobbies">
              <DraftingCompassIcon />
              <span>Di luar meja gambar: latihan olahraga panahan untuk melatih ketenangan sudut, serta membaca komik sambil mengulik workflow AI baru.</span>
            </p>
            <div className="tech-strip" aria-label="Perangkat dan format di katalog">
              {ALL_TECHNOLOGIES.slice(0, 8).map((tech) => (
                <span key={tech} className="tech-pill">{tech}</span>
              ))}
            </div>
            <div className="about-links">
              <a className="ink-link" href="mailto:bimachaktiadi.s@gmail.com">bimachaktiadi.s@gmail.com</a>
              <a className="ink-link" href="https://github.com/Luciansvon" target="_blank" rel="noopener noreferrer">GitHub Bima</a>
            </div>
          </div>
          <div className="about-media-col">
            <figure className="about-photo-card profile-card">
              <img
                className="profile-photo"
                src={bimaProfileImg}
                width={640}
                height={800}
                alt="Foto profil Bima Chakti Adi Surya."
                loading="lazy"
                decoding="async"
              />
              <figcaption>
                <strong>Bima Chakti Adi Surya</strong>
                <span>Mahasiswa Desain Furnitur · Polifurneka Kendal</span>
                <span className="profile-meta">Magang R&amp;D Pijar Sukma · Anggota FLMPI</span>
              </figcaption>
            </figure>
            <figure className="about-photo-card flmpi-card">
              <img
                className="flmpi-photo"
                src={flmpiDocImg}
                width={960}
                height={688}
                alt="Dokumentasi kegiatan bersama anggota Forum Lembaga Mahasiswa Perindustrian Indonesia (FLMPI) membawa bendera organisasi."
                loading="lazy"
                decoding="async"
              />
              <figcaption>
                <strong>Dokumentasi FLMPI</strong>
                <span>Forum Lembaga Mahasiswa Perindustrian Indonesia · Polifurneka</span>
              </figcaption>
            </figure>
          </div>
        </section>

        <section className="notebook-stage shell" id="catatan" aria-labelledby="notebook-heading">
          <div className="notebook-header">
            <h2 id="notebook-heading"><i>03 <SectionMark /></i> Catatan Desain</h2>
            <p>Uji cepat kemiringan sandaran di atas kertas kerja sebelum dipindahkan ke model 3D penuh.</p>
          </div>
          <ChairStudy />
        </section>

        <section className="process shell" id="proses" aria-labelledby="process-heading">
          <h2 id="process-heading"><i>04 <SectionMark /></i> Proses <br />Berkarya</h2>
          <ol>
            {steps.map(([art, title, caption], index) => (
              <li key={art}>
                {index < steps.length - 1 && <ProcessConnector />}
                <Artwork panel={art} />
                <strong>{title}</strong>
                <p>{caption}</p>
              </li>
            ))}
          </ol>
        </section>

        <section className="contact" id="kontak" aria-labelledby="contact-heading">
          <Artwork panel="nap" />
          <h2 id="contact-heading">Mari<br />Berkolaborasi.</h2>
          <div className="contact-body">
            <p>
              Terbuka untuk diskusi desain furnitur, pemodelan 3D, kebutuhan studio foto produk, plugin SketchUp, maupun eksperimen AI.
            </p>
            <div className="contact-actions">
              <a href="mailto:bimachaktiadi.s@gmail.com" className="btn">
                <EmailEnvelopeIcon />
                <span>Email Bima</span>
              </a>
              <a href="https://github.com/Luciansvon" target="_blank" rel="noopener noreferrer" className="btn btn-contact-ghost">
                GitHub
              </a>
            </div>
            <p className="contact-meta">
              <a href="mailto:bimachaktiadi.s@gmail.com">bimachaktiadi.s@gmail.com</a> · <a href="/katalog/">Katalog Karya</a>
            </p>
          </div>
          <Artwork panel="chalk" />
        </section>
      </main>
      <SiteFooter />
    </div>
  );
}
