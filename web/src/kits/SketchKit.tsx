import { MascotCat } from './MascotCat';
import { ALL_PROJECTS } from '../data/projects';

export function BrandMark() {
  return (
    <svg
      width="32"
      height="32"
      viewBox="0 0 36 36"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className="brand-cube-svg"
    >
      <polygon
        points="18,3 31,10.5 31,25.5 18,33 5,25.5 5,10.5"
        fill="#ffffff"
        stroke="#0f172a"
        strokeWidth="2.4"
        strokeLinejoin="round"
      />
      <path d="M5,10.5 L18,18 L31,10.5 M18,18 V33" stroke="#0f172a" strokeWidth="2.2" strokeLinejoin="round" />
      <circle cx="18" cy="18" r="2.8" fill="#1d4ed8" />
    </svg>
  );
}

export function SectionMark() {
  return (
    <svg className="mark-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor"
      strokeWidth="1.9" strokeLinejoin="round" strokeLinecap="round" aria-hidden="true">
      <path d="M5.9 14.9 17.4 3.4 20.6 6.6 9.1 18.1" />
      <path d="M14.4 6.4 17.6 9.6" />
      <path className="mark-dot" d="M3 21 5.9 14.9 9.1 18.1Z" />
    </svg>
  );
}

export function SketchUnderline({ className = '' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 220 14"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={`sketch-underline ${className}`.trim()}
      aria-hidden="true"
    >
      <path
        d="M3 10 C56 4, 148 3, 217 8"
        stroke="#2563eb"
        strokeWidth="3.5"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function CatalogHeaderIllustration() {
  return (
    <svg
      viewBox="0 0 560 230"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="catalog-header-svg"
      role="img"
      aria-label="Ilustrasi maskot kucing inventor memeriksa arsip blueprint komponen dan kotak proyek workshop."
    >
      {/* Blueprint wall board */}
      <rect x="196" y="16" width="336" height="196" rx="6" fill="#ffffff" stroke="#0f172a" strokeWidth="2.2" />
      {/* Subtle drafting lines */}
      <g stroke="#0f172a" strokeOpacity="0.1" strokeWidth="1">
        <path d="M196 56 H532 M196 96 H532 M196 136 H532 M196 176 H532" />
        <path d="M246 16 V212 M296 16 V212 M346 16 V212 M396 16 V212 M446 16 V212 M496 16 V212" />
      </g>

      {/* Exploded archive module sketch */}
      <g stroke="#0f172a" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        {/* Left frame diagram */}
        <path d="M242 54 L306 50 L300 116 L246 120 Z" />
        <path d="M246 120 L318 116 L336 132 L262 136 Z" />
        <path d="M246 120 L240 176 M262 136 L258 182 M318 116 L316 170 M336 132 L332 178" />
        {/* Right modular crate diagram */}
        <rect x="382" y="102" width="112" height="72" rx="3" fill="#e2e8f0" />
        <line x1="382" y1="138" x2="494" y2="138" />
        <rect x="424" y="116" width="28" height="6" rx="2" fill="#0f172a" />
        <rect x="424" y="152" width="28" height="6" rx="2" fill="#0f172a" />
        {/* Floating lid above crate */}
        <polygon points="376,78 498,78 510,88 364,88" fill="#cbd5e1" />
      </g>

      {/* Dimension callouts */}
      <g stroke="#2563eb" strokeWidth="1.5">
        <path d="M222 54 V176 M217 54 H227 M217 176 H227" />
        <path d="M240 192 H332 M240 187 V197 M332 187 V197" />
      </g>
      <text x="202" y="118" fill="#1d4ed8" fontFamily="'JetBrains Mono', monospace" fontSize="10">
        {ALL_PROJECTS.length}
      </text>
      <text x="266" y="204" fill="#1d4ed8" fontFamily="'JetBrains Mono', monospace" fontSize="10">
        ARSIP · V2
      </text>

      {/* Mascot as archive keeper with clipboard */}
      <g transform="translate(20, 12) scale(0.92)">
        <MascotCat pose="inspecting" />
      </g>
    </svg>
  );
}

export function ArchiveDrawerIcon({ className = '' }: { className?: string }) {
  return (
    <svg
      className={`kit-icon ${className}`.trim()}
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.9"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <rect x="3" y="4" width="18" height="16" rx="2" />
      <path d="M3 10H21 M3 15H21" />
      <path d="M9.5 7H14.5 M9.5 12.5H14.5 M9.5 17.5H14.5" />
    </svg>
  );
}

export function EmailEnvelopeIcon({ className = '' }: { className?: string }) {
  return (
    <svg
      className={`kit-icon ${className}`.trim()}
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.9"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <rect x="3" y="5" width="18" height="14" rx="2" />
      <path d="M4 7 12 13 20 7" />
    </svg>
  );
}

export function ProcessConnector({ className = '' }: { className?: string }) {
  return (
    <svg
      className={`process-connector ${className}`.trim()}
      viewBox="0 0 64 20"
      fill="none"
      aria-hidden="true"
    >
      <path
        d="M3 11 C19 4, 41 15, 57 9"
        stroke="#1d4ed8"
        strokeWidth="2"
        strokeLinecap="round"
      />
      <path
        d="M52 5.5 L59 9 L53.5 14.5"
        stroke="#0f172a"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function DraftingCompassIcon({ className = '' }: { className?: string }) {
  return (
    <svg
      className={`kit-icon ${className}`.trim()}
      width="20"
      height="20"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.85"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <circle cx="12" cy="5.5" r="2.2" />
      <path d="M12 2V3.3 M10.7 7.4 6 21 M13.3 7.4 18 21 M7.5 14.5C10.2 16 13.8 16 16.5 14.5" />
    </svg>
  );
}
