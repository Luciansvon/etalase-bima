// The two supplied 1199 × 1312 sheets share a coordinate system.
// Only illustrations are visible. Headings, links and controls are HTML.
const studio = new URL('../art/studio.webp', import.meta.url).href;
const drawing = new URL('../art/drawing.webp', import.meta.url).href;

const panels = {
  desk: [studio, 378, 51, 821, 476],
  walk: [studio, 275, 682, 232, 258],
  chair: [studio, 550, 610, 362, 183],
  idea: [studio, 289, 965, 166, 77],
  plan: [studio, 502, 965, 170, 77],
  sample: [studio, 726, 965, 167, 77],
  result: [studio, 970, 965, 114, 77],
  nap: [studio, 0, 1107, 451, 152],
  chalk: [studio, 1000, 1111, 199, 148],
  board: [drawing, 274, 71, 925, 277],
  books: [drawing, 0, 1012, 284, 230],
} as const;

export function Artwork({ panel, label, children }: { panel: keyof typeof panels; label?: string; children?: React.ReactNode }) {
  const [src, x, y, w, h] = panels[panel];
  return (
    <svg preserveAspectRatio={panel === 'chair' ? 'xMaxYMid slice' : 'xMidYMid meet'} className={`art art-${panel}`} viewBox={`${x} ${y} ${w} ${h}`} width={w} height={h}
      role={label ? 'img' : undefined} aria-label={label} aria-hidden={!label}>
      <image id={`sheet-${panel}`} href={src} width="1199" height="1312" />
      {children}
    </svg>
  );
}
