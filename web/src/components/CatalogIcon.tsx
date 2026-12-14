const paths = {
  All: 'M12 2 22 7 12 12 2 7Z M2 7V17L12 22 22 17V7 M12 12V22',
  Plugins: 'M8 3V8M16 3V8M5 8H19V12A7 7 0 0 1 5 12Z M12 19V22',
  'AI Skills': 'M5 5H19V19H5Z M9 9H15V15H9Z M9 2V5M15 2V5M9 19V22M15 19V22M2 9H5M2 15H5M19 9H22M19 15H22',
  '3D Modeling': 'M12 2 22 7 12 12 2 7Z M2 7V17L12 22 22 17V7 M12 12V22 M7 4.5 17 9.5V19.5',
  'Motion Graphics': 'M2 5H22V19H2Z M9 9 15 12 9 15Z',
  'Furniture Design': 'M6 11 5 3H19L18 11 M5 11H19L21 15H3Z M5 15 4 22M19 15 20 22',
  grid: 'M3 3H10V10H3Z M14 3H21V10H14Z M3 14H10V21H3Z M14 14H21V21H14Z',
  list: 'M3 5H4M8 5H21M3 12H4M8 12H21M3 19H4M8 19H21',
  search: 'M17 10A7 7 0 1 1 3 10A7 7 0 1 1 17 10 M15 15 21 21',
};

export function CatalogIcon({ name }: { name: keyof typeof paths }) {
  return (
    <svg aria-hidden="true" width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor"
      strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <path d={paths[name]} />
    </svg>
  );
}
