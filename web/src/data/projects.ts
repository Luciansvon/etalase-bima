import rawPlugins from '@catalog/plugins.json';

export type ProjectCategory =
  | 'AI Skills'
  | 'Plugins'
  | '3D Modeling'
  | 'Motion Graphics'
  | 'Furniture Design';

export type ProjectStatus = 'available' | 'held';

export interface ProjectItem {
  id: string;
  name: string;
  primaryCategory: ProjectCategory;
  categories: ProjectCategory[];
  projectType: 'Plugin SketchUp' | 'Skill AI' | 'Studi Furnitur & 3D';
  status: ProjectStatus;
  version?: string;
  platform: string;
  size?: string;
  summary: string;
  details: string[];
  previewNote?: string;
  image: string;
  imageAlt: string;
  technologies: string[];
  tags: string[];
  downloadUrl?: string;
  repoUrl?: string;
  featured?: boolean;
  orderIndex: number;
}

interface RawPlugin {
  id: string;
  name: string;
  version: string;
  platform: string;
  summary: string;
  details: string;
  status: 'available' | 'held';
  image?: string;
  imageAlt?: string;
  downloadUrl?: string;
  size?: string;
}

const PLUGIN_REPO_URL = 'https://github.com/Luciansvon/Plugin-MCP-Sket';

const PLUGIN_META: Record<
  string,
  { technologies: string[]; tags: string[]; extraCategories?: ProjectCategory[]; featured?: boolean }
> = {
  'sketchup-mcp': {
    technologies: ['SketchUp Ruby', 'MCP', 'Windows'],
    tags: ['hub', 'ekosistem', 'ai-bridge', 'rbz'],
    extraCategories: ['AI Skills'],
    featured: true,
  },
  'bom-workshop': {
    technologies: ['SketchUp Ruby', 'BOM', 'Windows'],
    tags: ['kabinet', 'daftar-potong', 'estimasi', 'rbz'],
  },
  'cadops-studio': {
    technologies: ['SketchUp Ruby', 'Geometry', 'Windows x64'],
    tags: ['bevel', 'boolean', 'deformasi', 'rbz'],
  },
  ecodraft: {
    technologies: ['SketchUp Ruby', 'PDF', 'DXF', 'SVG', 'Windows x64'],
    tags: ['gambar-kerja', '2d-drafting', 'workshop', 'rbz'],
  },
  'joinery-studio': {
    technologies: ['SketchUp Ruby', 'DXF', 'Parametric'],
    tags: ['sambungan-kayu', 'joinery', 'furnitur', 'rbz'],
  },
  'pulgin-namer': {
    technologies: ['SketchUp Ruby', 'Viewport', 'Windows'],
    tags: ['penamaan', 'komponen', 'organisasi', 'rbz'],
  },
  palettegen: {
    technologies: ['SketchUp Ruby', 'Color 60-30-10', 'Windows'],
    tags: ['palet-warna', 'finishing', 'serat-kayu', 'rbz'],
  },
  'stress-test': {
    technologies: ['SketchUp Ruby', 'Structural Sim', 'Windows x64'],
    tags: ['tegangan', 'lendutan', 'analisis', 'rbz'],
  },
  'sket-cnc': {
    technologies: ['SketchUp Ruby', 'DXF', 'G-code', 'Nesting'],
    tags: ['cnc', 'plywood', 'audit-ditahan'],
  },
};

const pluginProjects: ProjectItem[] = (rawPlugins as RawPlugin[]).map((plugin, idx) => {
  const meta = PLUGIN_META[plugin.id] ?? {
    technologies: ['SketchUp Ruby', plugin.platform],
    tags: ['sketchup', 'plugin'],
  };
  const categories: ProjectCategory[] = ['Plugins', ...(meta.extraCategories ?? [])];
  return {
    id: plugin.id,
    name: plugin.name,
    primaryCategory: 'Plugins',
    categories,
    projectType: 'Plugin SketchUp',
    status: plugin.status,
    version: plugin.version,
    platform: plugin.platform,
    size: plugin.size,
    summary: plugin.summary,
    details: [plugin.details],
    previewNote: 'Ilustrasi fungsi, bukan tangkapan layar plugin.',
    image: plugin.image ? `/assets/plugins/${plugin.image}` : '/assets/bangku/rak-utuh.webp',
    imageAlt: plugin.imageAlt ?? `Ilustrasi fungsi ${plugin.name}.`,
    technologies: meta.technologies,
    tags: meta.tags,
    downloadUrl: plugin.status === 'available' ? plugin.downloadUrl : undefined,
    repoUrl: PLUGIN_REPO_URL,
    featured: meta.featured,
    orderIndex: idx + 1,
  };
});

const aiSkillProjects: ProjectItem[] = [
  {
    id: 'logic-auditor-v2',
    name: 'Logic Auditor V2',
    primaryCategory: 'AI Skills',
    categories: ['AI Skills'],
    projectType: 'Skill AI',
    status: 'available',
    platform: 'Edisi Web · Markdown',
    summary: 'Audit klaim, asumsi, dan skenario gagal dari beberapa sudut pandang.',
    details: [
      'Skill ini dibuat supaya hasil audit bisa ditelusuri: mana yang sudah terbukti, mana yang baru dugaan, dan tes apa yang bisa membedakannya.',
      'Misalnya, jika alur unduhan diklaim bekerja tanpa login, audit mengecek apakah pengunjung tanpa akun benar-benar mendapat filenya.',
    ],
    previewNote: 'Ilustrasi proses audit, bukan tangkapan layar.',
    image: '/assets/skills/logic-auditor-v2.webp',
    imageAlt: 'Tiga lembar audit: klaim, grafik bukti dengan kaca pembesar, dan tanda verifikasi.',
    technologies: ['Markdown', 'Audit Framework', 'AI Skill'],
    tags: ['audit', 'logika', 'verifikasi', 'premortem'],
    repoUrl: 'https://github.com/Luciansvon/Logic-auditor-skill',
    orderIndex: 10,
  },
  {
    id: 'ta-modular',
    name: 'TA Modular Mentor',
    primaryCategory: 'AI Skills',
    categories: ['AI Skills'],
    projectType: 'Skill AI',
    status: 'available',
    platform: 'Akademik · Skripsi',
    summary: 'Susun judul, rumusan masalah, dan metode yang saling nyambung.',
    details: [
      'Sebelum menulis Bab I, cek apakah pertanyaan riset bisa dijawab dengan data yang benar-benar bisa dikumpulkan.',
    ],
    previewNote: 'Ilustrasi cara pakai, bukan tangkapan layar.',
    image: '/assets/skills/ta-modular.webp',
    imageAlt: 'Lembar kerja konseptual untuk masalah, metode, dan evaluasi riset.',
    technologies: ['Metodologi Riset', 'Markdown', 'AI Skill'],
    tags: ['skripsi', 'tugas-akhir', 'proposal', 'metodologi'],
    repoUrl: 'https://github.com/Luciansvon/Skill-Mentor-TA-Skripsi',
    orderIndex: 13,
  },
];

export const ALL_PROJECTS: ProjectItem[] = [
  ...pluginProjects,
  ...aiSkillProjects,
];

export const CATALOG_CATEGORIES: ProjectCategory[] = [
  'AI Skills',
  'Plugins',
  '3D Modeling',
  'Motion Graphics',
  'Furniture Design',
];

export const ALL_TECHNOLOGIES: string[] = Array.from(
  new Set(ALL_PROJECTS.flatMap((p) => p.technologies))
).sort((a, b) => a.localeCompare(b, 'id'));

export const ALL_PROJECT_TYPES: ProjectItem['projectType'][] = Array.from(
  new Set(ALL_PROJECTS.map((p) => p.projectType))
);

export const ALL_TAGS: string[] = Array.from(
  new Set(ALL_PROJECTS.flatMap((p) => p.tags))
).sort((a, b) => a.localeCompare(b, 'id'));

export function getProjectById(id: string): ProjectItem | undefined {
  return ALL_PROJECTS.find((item) => item.id === id);
}

export function getFeaturedProject(): ProjectItem {
  return ALL_PROJECTS.find((item) => item.featured) ?? ALL_PROJECTS[0];
}

export function getCatalogSummary() {
  const plugins = ALL_PROJECTS.filter((p) => p.primaryCategory === 'Plugins');
  const availablePlugins = plugins.filter((p) => p.status === 'available').length;
  const heldPlugins = plugins.filter((p) => p.status === 'held').length;
  const aiSkills = ALL_PROJECTS.filter((p) => p.primaryCategory === 'AI Skills').length;
  const aiSkillCategoryCount = ALL_PROJECTS.filter((p) => p.categories.includes('AI Skills')).length;
  const emptyCategories = CATALOG_CATEGORIES.filter(
    (cat) => !ALL_PROJECTS.some((p) => p.categories.includes(cat))
  );
  return {
    totalProjects: ALL_PROJECTS.length,
    pluginCount: plugins.length,
    availablePluginCount: availablePlugins,
    heldPluginCount: heldPlugins,
    aiSkillCount: aiSkills,
    aiSkillCategoryCount,
    emptyCategories,
  };
}
