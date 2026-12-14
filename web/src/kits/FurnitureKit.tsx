import { useState } from 'react';
import { MascotCat } from './MascotCat';

/**
 * Scene 06: Furniture & Product Design
 * Exploded-view Chair that transforms into a Nightstand.
 * Scroll drives exploded -> assembled state; interactive buttons also let visitors
 * toggle Exploded / Kursi / Nakas modes directly (accessible by click and keyboard).
 */
export function ChairNightstandExplodedSvg() {
  const [mode, setMode] = useState<'exploded' | 'chair' | 'nightstand'>('chair');

  return (
    <div className={`furniture-stage furniture-mode-${mode}`}>
      <div className="furniture-controls" role="group" aria-label="Mode tampilan furnitur transformable">
        <button
          type="button"
          className={`mode-chip ${mode === 'exploded' ? 'is-active' : ''}`}
          aria-pressed={mode === 'exploded'}
          onClick={() => setMode('exploded')}
        >
          Exploded View
        </button>
        <button
          type="button"
          className={`mode-chip ${mode === 'chair' ? 'is-active' : ''}`}
          aria-pressed={mode === 'chair'}
          onClick={() => setMode('chair')}
        >
          Mode Kursi
        </button>
        <button
          type="button"
          className={`mode-chip ${mode === 'nightstand' ? 'is-active' : ''}`}
          aria-pressed={mode === 'nightstand'}
          onClick={() => setMode('nightstand')}
        >
          Mode Nakas
        </button>
      </div>

      <svg
        viewBox="0 0 600 380"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="stage-svg furniture-svg"
        role="img"
        aria-label="Diagram konstruksi furnitur transformable yang dapat berubah antara kursi dan nakas dengan garis dimensi."
      >
        {/* Subtle construction axes */}
        <g stroke="#292C30" strokeOpacity="0.18" strokeWidth="1.2" strokeDasharray="5 5">
          <line x1="210" y1="48" x2="210" y2="332" />
          <line x1="364" y1="48" x2="364" y2="332" />
          <line x1="128" y1="214" x2="452" y2="214" />
        </g>

        {/* Left Side Frame */}
        <g className="furn-part furn-frame-l" stroke="#292C30" strokeWidth="2.4" strokeLinejoin="round">
          <path d="M188 158 L216 144 L216 294 L188 308 Z" fill="#E5D3B3" />
          <path d="M216 144 L232 152 L232 288 L216 294 Z" fill="#D4BC94" />
        </g>

        {/* Right Side Frame */}
        <g className="furn-part furn-frame-r" stroke="#292C30" strokeWidth="2.4" strokeLinejoin="round">
          <path d="M352 158 L380 144 L380 294 L352 308 Z" fill="#E5D3B3" />
          <path d="M336 152 L352 158 L352 308 L336 300 Z" fill="#D4BC94" />
        </g>

        {/* Seat / Nightstand Top Panel */}
        <g className="furn-part furn-seat" stroke="#292C30" strokeWidth="2.4" strokeLinejoin="round">
          <polygon points="204,196 364,196 386,214 182,214" fill="#F9F5EC" />
          <rect x="182" y="214" width="204" height="16" rx="2" fill="#E5D3B3" />
        </g>

        {/* Foldable Backrest -> folds flat to become Nightstand Upper Deck */}
        <g className="furn-part furn-backrest" stroke="#292C30" strokeWidth="2.4" strokeLinejoin="round">
          <rect x="206" y="76" width="156" height="104" rx="6" fill="#F9F5EC" />
          <rect x="220" y="90" width="128" height="76" rx="4" fill="#EBE4D6" strokeWidth="1.6" />
          {/* Pivot hinge dots */}
          <circle cx="216" cy="172" r="4.5" fill="#E85D3F" />
          <circle cx="352" cy="172" r="4.5" fill="#E85D3F" />
        </g>

        {/* Under-seat Modular Drawer (slides in for Nightstand mode) */}
        <g className="furn-part furn-drawer" stroke="#292C30" strokeWidth="2.2" strokeLinejoin="round">
          <rect x="218" y="236" width="132" height="54" rx="3" fill="#F9F5EC" />
          <line x1="218" y1="262" x2="350" y2="262" strokeWidth="1.6" />
          <rect x="268" y="246" width="32" height="6" rx="3" fill="#292C30" />
          <rect x="268" y="272" width="32" height="6" rx="3" fill="#292C30" />
        </g>

        {/* Dimension Lines & Construction Annotations */}
        <g className="furn-dimensions" stroke="#C13E22" strokeWidth="1.6" strokeLinecap="round">
          {/* Height dimension */}
          <path d="M144 78 V308 M138 78 H150 M138 308 H150" />
          {/* Width dimension */}
          <path d="M188 334 H380 M188 328 V340 M380 328 V340" />
        </g>
        <g className="furn-annotations">
          <text x="92" y="198" fill="#C13E22" fontFamily="'JetBrains Mono', monospace" fontSize="11.5">
            {mode === 'nightstand' ? '520 mm' : '780 mm'}
          </text>
          <text x="254" y="352" fill="#C13E22" fontFamily="'JetBrains Mono', monospace" fontSize="11.5">
            480 mm · kayu solid
          </text>
          <text x="398" y="102" fill="#292C30" fontFamily="'Space Grotesk', sans-serif" fontSize="19" fontWeight="700">
            {mode === 'exploded'
              ? '7 titik kunci knock-down'
              : mode === 'nightstand'
                ? 'sandaran rebah -> meja nakas'
                : 'engsel lipat 90 deg'}
          </text>
          <path d="M394 110 Q374 128 358 164" stroke="#E85D3F" strokeWidth="1.8" fill="none" strokeLinecap="round" />
        </g>

        {/* Mascot inspecting furniture */}
        <g transform="translate(418, 164) scale(0.76)">
          <MascotCat pose={mode === 'exploded' ? 'pulling' : 'inspecting'} />
        </g>
      </svg>
    </div>
  );
}
