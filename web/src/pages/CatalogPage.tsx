import { StudioCat } from '../components/StudioCat';
import { useEffect, useMemo, useState } from 'react';
import { SiteHeader } from '../components/SiteHeader';
import { SiteFooter } from '../components/SiteFooter';
import { ProjectModal } from '../components/ProjectModal';
import {
  ALL_PROJECTS,
  ALL_PROJECT_TYPES,
  ALL_TAGS,
  ALL_TECHNOLOGIES,
  CATALOG_CATEGORIES,
  getFeaturedProject,
  getProjectById,
  type ProjectCategory,
  type ProjectItem,
  type ProjectStatus,
} from '../data/projects';
import { Artwork } from '../components/Artwork';
import { CatalogIcon } from '../components/CatalogIcon';
import { SectionMark } from '../kits/SketchKit';

const labels: Record<ProjectCategory, string> = {
  Plugins: 'Plugin SketchUp', 'AI Skills': 'Skill AI', '3D Modeling': 'Model 3D',
  'Motion Graphics': 'Motion Graphics', 'Furniture Design': 'Desain Furnitur',
};
const pageSize = 6;
type SortOption = 'default' | 'alpha-asc' | 'alpha-desc' | 'available-first';

export function CatalogPage() {
  const [selectedCategory, setSelectedCategory] = useState<'All' | ProjectCategory>(() => {
    const cat = new URLSearchParams(window.location.search).get('kategori');
    return CATALOG_CATEGORIES.find(c => c === cat) ?? 'All';
  });
  const [selectedStatus, setSelectedStatus] = useState<'all' | ProjectStatus>('all');
  const [selectedType, setSelectedType] = useState<'all' | ProjectItem['projectType']>('all');
  const [selectedTech, setSelectedTech] = useState<string>('all');
  const [selectedTag, setSelectedTag] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState<SortOption>('default');
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const [mobileFilterOpen, setMobileFilterOpen] = useState(false);
  const [activeProject, setActiveProject] = useState<ProjectItem | null>(null);

  const featuredProject = useMemo(() => getFeaturedProject(), []);

  // Read initial query params (?kategori=Plugins) and hash (#karya-...)
  useEffect(() => {
    const syncHash = () => {
      const hash = window.location.hash;
      if (hash.startsWith('#karya-')) {
        const id = hash.slice('#karya-'.length);
        const found = getProjectById(id);
        setActiveProject(found ?? null);
      } else setActiveProject(null);
    };
    syncHash();
    window.addEventListener('hashchange', syncHash);
    return () => window.removeEventListener('hashchange', syncHash);
  }, []);

  const categoryCounts = useMemo(() => {
    const counts: Record<string, number> = { All: ALL_PROJECTS.length };
    for (const cat of CATALOG_CATEGORIES) {
      counts[cat] = ALL_PROJECTS.filter((p) => p.categories.includes(cat)).length;
    }
    return counts;
  }, []);

  const filteredProjects = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    const list = ALL_PROJECTS.filter((item) => {
      if (selectedCategory !== 'All' && !item.categories.includes(selectedCategory)) return false;
      if (selectedStatus !== 'all' && item.status !== selectedStatus) return false;
      if (selectedType !== 'all' && item.projectType !== selectedType) return false;
      if (selectedTech !== 'all' && !item.technologies.includes(selectedTech)) return false;
      if (selectedTag !== 'all' && !item.tags.includes(selectedTag)) return false;
      if (q) {
        const haystack = [
          item.name,
          item.summary,
          item.projectType,
          item.platform,
          ...item.categories,
          ...item.technologies,
          ...item.tags,
        ]
          .join(' ')
          .toLowerCase();
        if (!haystack.includes(q)) return false;
      }
      return true;
    });

    const sorted = [...list];
    if (sortBy === 'alpha-asc') {
      sorted.sort((a, b) => a.name.localeCompare(b.name, 'id'));
    } else if (sortBy === 'alpha-desc') {
      sorted.sort((a, b) => b.name.localeCompare(a.name, 'id'));
    } else if (sortBy === 'available-first') {
      sorted.sort((a, b) => {
        if (a.status === b.status) return a.orderIndex - b.orderIndex;
        return a.status === 'available' ? -1 : 1;
      });
    } else {
      sorted.sort((a, b) => a.orderIndex - b.orderIndex);
    }
    return sorted;
  }, [selectedCategory, selectedStatus, selectedType, selectedTech, selectedTag, searchQuery, sortBy]);

  const activeFilters: { key: string; label: string; clear: () => void }[] = [];
  if (selectedCategory !== 'All') {
    activeFilters.push({
      key: 'cat',
      label: `Kategori: ${labels[selectedCategory]}`,
      clear: () => setSelectedCategory('All'),
    });
  }
  if (selectedStatus !== 'all') {
    activeFilters.push({
      key: 'status',
      label: `Status: ${selectedStatus === 'available' ? 'Tersedia' : 'Ditahan'}`,
      clear: () => setSelectedStatus('all'),
    });
  }
  if (selectedType !== 'all') {
    activeFilters.push({
      key: 'type',
      label: `Tipe: ${selectedType}`,
      clear: () => setSelectedType('all'),
    });
  }
  if (selectedTech !== 'all') {
    activeFilters.push({
      key: 'tech',
      label: `Teknologi: ${selectedTech}`,
      clear: () => setSelectedTech('all'),
    });
  }
  if (selectedTag !== 'all') {
    activeFilters.push({
      key: 'tag',
      label: `Tag: #${selectedTag}`,
      clear: () => setSelectedTag('all'),
    });
  }
  if (searchQuery.trim()) {
    activeFilters.push({
      key: 'q',
      label: `Cari: "${searchQuery.trim()}"`,
      clear: () => setSearchQuery(''),
    });
  }

  const resetAllFilters = () => {
    setSelectedCategory('All');
    setSelectedStatus('all');
    setSelectedType('all');
    setSelectedTech('all');
    setSelectedTag('all');
    setSearchQuery('');
    setSortBy('default');
  };

  const [page, setPage] = useState(1);
  const showFeatured = !activeFilters.length && sortBy === 'default' && viewMode === 'grid';
  const results = showFeatured
    ? filteredProjects.filter((item) => item.id !== featuredProject.id)
    : filteredProjects;
  const pages = Math.ceil(results.length / pageSize);
  const start = (page - 1) * pageSize;

  useEffect(() => { setPage(1); }, [filteredProjects, viewMode]);
  useEffect(() => {
    const url = new URL(window.location.href);
    if (selectedCategory === 'All') url.searchParams.delete('kategori');
    else url.searchParams.set('kategori', selectedCategory);
    window.history.replaceState(null, '', url);
  }, [selectedCategory]);

  function goToPage(target: number) {
    setPage(target);
    requestAnimationFrame(() => {
      const heading = document.getElementById('results-title');
      heading?.focus({ preventScroll: true });
      heading?.scrollIntoView({ block: 'start' });
    });
  }

  return (
    <div className="page-shell">
      <SiteHeader currentPage="catalog" />
      <main id="konten-utama">
        <section className="catalog-hero" aria-labelledby="catalog-title">
          <div className="drawing">
            <StudioCat panel="board" />
            <svg viewBox="274 71 925 277" aria-hidden="true" key={selectedCategory}>
              <path pathLength="1" className="ink-stroke" d="M714 233 721 183 752 173 764 133 810 133 797 178 802 222 797 223 789 187 770 197 763 244 758 243 762 198 728 194 718 235Z M721 184 767 191 796 177 752 173 M839 272 859 206 908 191 973 195 963 280 900 276 901 217 972 195 M901 217 859 206 M850 157 906 129 971 129 923 157Z" />
            </svg>
          </div>
          <div className="catalog-hero-copy">
            <p className="eyebrow">Katalog proyek</p>
            <h1 id="catalog-title">Koleksi<br />Karya <br />Bima.</h1>
            <p>Arsip plugin SketchUp dan skill AI dari meja kerja saya, dilengkapi ruang kategori model 3D, motion graphics, dan desain furnitur yang sedang disiapkan.</p>
          </div>
        </section>
        <section className="catalog-explorer shell" aria-label="Katalog proyek">
          <label className="search-field">
            <CatalogIcon name="search" />
            <span className="sr-only">Cari proyek di katalog</span>
            <input type="search" id="catalog-search" placeholder="Cari proyek…" value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)} autoComplete="off" />
          </label>
          <button type="button" className="mobile-filter-bar btn btn-secondary" aria-expanded={mobileFilterOpen}
            aria-controls="catalog-sidebar" onClick={() => setMobileFilterOpen(!mobileFilterOpen)}>
            {mobileFilterOpen ? 'Tutup filter' : 'Filter'}
          </button>
          <aside
            id="catalog-sidebar"
            className={`catalog-sidebar ${mobileFilterOpen ? 'is-open' : ''}`}
            aria-label="Filter proyek"
          >
            <div className="filter-group">
              <h2 className="filter-heading">Kategori</h2>
              <ul className="category-list" role="list">
                <li>
                  <button
                    type="button"
                    className={`cat-btn ${selectedCategory === 'All' ? 'is-active' : ''}`}
                    aria-pressed={selectedCategory === 'All'}
                    onClick={() => setSelectedCategory('All')}
                  >
                    <CatalogIcon name="All" /><span>Semua Proyek</span>
                    <span className="cat-count">{categoryCounts.All}</span>
                  </button>
                </li>
                {CATALOG_CATEGORIES.map((cat) => {
                  const count = categoryCounts[cat] ?? 0;
                  return (
                    <li key={cat}>
                      <button
                        type="button"
                        className={`cat-btn ${selectedCategory === cat ? 'is-active' : ''} ${count === 0 ? 'is-soon' : ''}`}
                        aria-pressed={selectedCategory === cat}
                        onClick={() => setSelectedCategory(cat)}
                      >
                        <CatalogIcon name={cat} />
                        <span>{labels[cat]}</span>
                        <span className="cat-count">{count === 0 ? 'Segera' : count}</span>
                      </button>
                    </li>
                  );
                })}
              </ul>
            </div>

            <div className="filter-group">
              <h2 className="filter-heading">Status Rilis</h2>
              <div className="radio-pill-group" role="group" aria-label="Filter status rilis">
                {(
                  [
                    ['all', 'Semua'],
                    ['available', 'Tersedia'],
                    ['held', 'Unduhan ditahan'],
                  ] as const
                ).map(([val, label]) => (
                  <button
                    key={val}
                    type="button"
                    className={`filter-chip ${selectedStatus === val ? 'is-active' : ''}`}
                    aria-pressed={selectedStatus === val}
                    onClick={() => setSelectedStatus(val)}
                  >
                    {label}
                  </button>
                ))}
              </div>
            </div>

            <div className="filter-group">
              <label className="filter-heading" htmlFor="filter-type">
                Tipe Proyek
              </label>
              <select
                id="filter-type"
                className="sketch-select"
                value={selectedType}
                onChange={(e) => setSelectedType(e.target.value as 'all' | ProjectItem['projectType'])}
              >
                <option value="all">Semua Tipe</option>
                {ALL_PROJECT_TYPES.map((type) => (
                  <option key={type} value={type}>
                    {type}
                  </option>
                ))}
              </select>
            </div>

            <div className="filter-group">
              <label className="filter-heading" htmlFor="filter-tech">
                Teknologi
              </label>
              <select
                id="filter-tech"
                className="sketch-select"
                value={selectedTech}
                onChange={(e) => setSelectedTech(e.target.value)}
              >
                <option value="all">Semua Teknologi</option>
                {ALL_TECHNOLOGIES.map((tech) => (
                  <option key={tech} value={tech}>
                    {tech}
                  </option>
                ))}
              </select>
            </div>

            <div className="filter-group">
              <label className="filter-heading" htmlFor="filter-tag">Tag</label>
              <select className="sketch-select" id="filter-tag" value={selectedTag}
                onChange={(e) => setSelectedTag(e.target.value)}>
                <option value="all">Semua tag</option>
                {ALL_TAGS.map((tag) => <option key={tag} value={tag}>#{tag}</option>)}
              </select>
            </div>
            <Artwork panel="books" />
          </aside>
          <div className="catalog-content">
            {showFeatured && page === 1 && (
              <article data-project={featuredProject.id} className="featured">
                <div className="featured-media">
                  <img src={featuredProject.image} alt={featuredProject.imageAlt} width="720" height="360" />
                  <span>Proyek Unggulan</span>
                </div>
                <div className="featured-info">
                  <p className="eyebrow">{featuredProject.projectType} {featuredProject.version && `· v${featuredProject.version}`}</p>
                  <h2>{featuredProject.name}</h2>
                  <p>{featuredProject.summary}</p>
                  <ul>{featuredProject.technologies.map(t => <li key={t}>{t}</li>)}</ul>
                  <div className="actions">
                    {featuredProject.downloadUrl && <a className="ink-link" href={featuredProject.downloadUrl}>Unduh RBZ</a>}
                    <button type="button" className="btn btn-primary" onClick={() => setActiveProject(featuredProject)}>Lihat Detail</button>
                  </div>
                </div>
              </article>
            )}
            <div className="catalog-toolbar">
              <div>
                <h2 id="results-title" tabIndex={-1}><SectionMark /> {showFeatured ? 'Proyek Lainnya' : activeFilters.length ? 'Hasil Pencarian' : 'Semua Proyek'}</h2>
                <p className="results-count" role="status" aria-live="polite">
                  {results.length ? `${start + 1}–${Math.min(start + pageSize, results.length)} dari ` : ''}{results.length} proyek
                </p>
              </div>
              <div className="toolbar-controls">
                <label htmlFor="catalog-sort">Urutkan</label>
                <select id="catalog-sort" className="sketch-select" value={sortBy} onChange={e => setSortBy(e.target.value as SortOption)}>
                  <option value="default">Pilihan Bima</option>
                  <option value="alpha-asc">Nama A–Z</option>
                  <option value="alpha-desc">Nama Z–A</option>
                  <option value="available-first">Tersedia dulu</option>
                </select>
                {(['grid', 'list'] as const).map(mode => (
                  <button type="button" className="view-btn" key={mode} aria-pressed={viewMode === mode}
                    aria-label={mode === 'grid' ? 'Tampilan kisi' : 'Tampilan daftar'} onClick={() => setViewMode(mode)}>
                    <CatalogIcon name={mode} />
                  </button>
                ))}
              </div>
            </div>
            {activeFilters.length > 0 && (
              <div className="active-filters">
                {activeFilters.map(f => (
                  <button key={f.key} type="button" onClick={f.clear} aria-label={`Hapus filter ${f.label}`}>{f.label} ×</button>
                ))}
                <button type="button" className="reset" onClick={resetAllFilters}>Reset semua</button>
              </div>
            )}
            {results.length === 0 ? (
              <div className="catalog-empty" role="status">
                {selectedCategory !== 'All' &&
                categoryCounts[selectedCategory] === 0 &&
                !searchQuery.trim() &&
                selectedStatus === 'all' &&
                selectedType === 'all' &&
                selectedTech === 'all' &&
                selectedTag === 'all' ? (
                  <>
                    <h2>Kategori {labels[selectedCategory]} belum memiliki proyek</h2>
                    <p>Belum ada karya yang dipublikasikan di kategori ini. Proyek nyata akan ditambahkan setelah selesai dirapikan dan diuji.</p>
                    <button type="button" className="btn btn-primary" onClick={resetAllFilters}>Lihat semua {ALL_PROJECTS.length} proyek</button>
                  </>
                ) : (
                  <>
                    <h2>Tidak ada proyek yang cocok</h2>
                    <p>Coba kata lain atau hapus salah satu filter.</p>
                    <button type="button" className="btn btn-primary" onClick={resetAllFilters}>Hapus filter dan pencarian</button>
                  </>
                )}
              </div>
            ) : (
              <ul key={`${page}-${sortBy}-${viewMode}-${selectedCategory}`} className={`catalog-cards is-${viewMode}`}>
                {results.slice(start, start + pageSize).map(project => (
                  <li key={project.id}>
                    <article className="project" data-project={project.id}>
                      <div className="card-thumb">
                        <img src={project.image} alt={project.imageAlt} width="720" height="360" loading="lazy" />
                        <span>{labels[project.primaryCategory]}</span>
                      </div>
                      <div className="card-content">
                        <h3>{project.name}</h3>
                        <p>{project.summary}</p>
                        <div className="card-actions">
                          {project.downloadUrl ? (
                            <a href={project.downloadUrl} aria-label={`Unduh ${project.name} versi ${project.version}`}>Unduh RBZ · v{project.version}</a>
                          ) : project.status === 'held' ? <span>Unduhan ditahan</span> : (
                            <a href={project.repoUrl} target="_blank" rel="noopener noreferrer">Repositori</a>
                          )}
                          <button className="detail" type="button" aria-label={`Lihat detail ${project.name}`}
                            onClick={() => setActiveProject(project)}>→</button>
                        </div>
                      </div>
                    </article>
                  </li>
                ))}
              </ul>
            )}
            {pages > 1 && (
              <nav className="pagination" aria-label="Halaman proyek">
                <button type="button" disabled={page === 1} onClick={() => goToPage(page - 1)} aria-label="Halaman sebelumnya">‹</button>
                {Array.from({ length: pages }, (_, i) => (
                  <button type="button" key={i} aria-current={page === i + 1 ? 'page' : undefined}
                    onClick={() => goToPage(i + 1)}>{i + 1}</button>
                ))}
                <button type="button" disabled={page === pages} onClick={() => goToPage(page + 1)} aria-label="Halaman berikutnya">›</button>
              </nav>
            )}
          </div>
        </section>
      </main>
      <SiteFooter />
      <ProjectModal
        project={activeProject}
        onClose={() => {
          setActiveProject(null);
          if (window.location.hash.startsWith('#karya-')) {
            window.history.replaceState(null, '', window.location.pathname + window.location.search);
          }
        }}
      />
    </div>
  );
}
