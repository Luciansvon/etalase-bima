import { useRef, useState, type PointerEvent } from 'react';
import { StudioCat } from './StudioCat';

export function StudioDesk() {
  const [lit, setLit] = useState(false);
  const beam = useRef<SVGPathElement>(null);

  function aim(x: number, y: number) {
    const floor = Math.max(315, Math.min(511, y));
    const center = Math.max(575, Math.min(1020, x));
    const spread = (floor - 180) * .47;
    beam.current?.setAttribute('d',
      `M620 218 Q680 195 728 147 L${center + spread} ${floor - 12} Q${center} ${floor + 32} ${center - spread} ${floor} Z`);
  }

  function follow(event: PointerEvent<HTMLDivElement>) {
    if (!lit || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const box = event.currentTarget.getBoundingClientRect();
    aim(378 + (event.clientX - box.left) * 821 / box.width, 51 + (event.clientY - box.top) * 476 / box.height);
  }

  return (
    <div className="studio" data-lit={lit} onPointerMove={follow} onPointerLeave={() => aim(685, 465)}>
      <StudioCat panel="desk" lamp={lit} />
      <svg className="desk-ink" viewBox="378 51 821 476" aria-hidden="true">
        <defs>
          <linearGradient id="light" x1="0" y1="0" x2=".08" y2="1">
            <stop stopColor="#93c5fd" stopOpacity=".52" />
            <stop offset="1" stopColor="#dbeafe" stopOpacity=".12" />
          </linearGradient>
          <radialGradient id="bulb">
            <stop stopColor="#ffffff" />
            <stop offset=".4" stopColor="#bfdbfe" stopOpacity=".58" />
            <stop offset="1" stopColor="#eff6ff" stopOpacity="0" />
          </radialGradient>
        </defs>
        <g className="beam">
          <path ref={beam} fill="url(#light)" d="M620 218Q680 195 728 147L819 453Q685 497 551 465Z" />
          <circle cx="671" cy="180" r="86" fill="url(#bulb)" />
        </g>
        <g className="pull" stroke="#0f172a" strokeWidth="2" fill="#2563eb">
          <path d="M714 168v44" strokeDasharray="2 2" />
          <circle cx="714" cy="218" r="6" />
        </g>
        <path className="trace" pathLength="1" fill="none" stroke="#2563eb" strokeWidth="3" strokeLinejoin="round"
          d="M568 405L573 344 617 332 632 281 683 280 671 340 674 346 686 397 681 398 669 347 634 356 634 416 630 416 630 357 577 351 571 405Z M572 344 633 350 671 340 617 332" />
        <g className="steam" fill="none" stroke="#64748b" strokeLinecap="round" strokeWidth="2.2">
          <path d="M752 375c-15-16 17-16 4-34" />
          <path d="M763 393c12-19-17-11-1-32" />
        </g>
      </svg>
      <button type="button" className="switch" aria-label="Lampu meja" aria-pressed={lit}
        title={lit ? 'Matikan lampu' : 'Nyalakan lampu'} onClick={() => setLit(!lit)}>
        <span>{lit ? 'Matikan lampu' : 'Nyalakan lampu'}</span>
      </button>
    </div>
  );
}
