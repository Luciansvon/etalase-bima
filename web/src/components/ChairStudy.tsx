import { useState } from 'react';
import { Artwork } from './Artwork';

export function ChairStudy() {
  const [angle, setAngle] = useState<number | null>(null);
  const tilt = (angle ?? 105) - 90;
  const rad = tilt * Math.PI / 180;

  return (
    <figure className="study">
      <div className="study-view">
        <Artwork panel="chair" label="Ilustrasi kursi kayu dengan dudukan berlapis kain." />
        {angle !== null && (
          <svg className="study-sketch" viewBox="0 0 300 270" aria-label={`Sketsa samping kursi, sudut sandaran ${angle} derajat`} role="img">
            <g fill="none" stroke="#1e293b" strokeWidth="1.7" strokeLinejoin="round">
              <path d="M35 240H271M202 246V22M45 140H256" opacity=".45" strokeDasharray="6 4" />
              <g fill="#cbd5e1">
                <path d="M82 151 70 239H59L69 150M197 148 217 239H228L212 147Z" />
                <path d="M62 138H212V154H62Z" />
                <path d="M66 138Q52 117 80 117H182Q199 117 198 138Z" fill="#ffffff" />
              </g>
              <g transform={`rotate(${tilt} 202 140)`}>
                <path d="M196 140V28Q196 20 209 24V140Z" fill="#cbd5e1" />
                <rect x="177" y="24" width="19" height="92" rx="7" fill="#ffffff" />
                <path d="M202 16V140" stroke="#1d4ed8" strokeDasharray="4 3" />
              </g>
              <path d={`M147 140A55 55 0 0 1 ${202 + 55 * Math.sin(rad)} ${140 - 55 * Math.cos(rad)}`} stroke="#1d4ed8" strokeWidth="3" />
              <circle cx="202" cy="140" r="5" fill="#2563eb" />
            </g>
            <text x="89" y="86" fill="#1d4ed8" fontSize="27" fontFamily="var(--font-mono)" fontWeight="600">{angle}°</text>
          </svg>
        )}
      </div>
      <figcaption>
        <p className="eyebrow">Studi bentuk</p>
        <h3>Sudut yang nyaman</h3>
        <p>Geser pengatur atau pilih sudut untuk melihat perubahan kemiringan sandaran pada sketsa kursi.</p>
        <div className="angle-presets" role="group" aria-label="Preset sudut sandaran">
          {(
            [
              [95, 'Tegak'],
              [105, 'Santai'],
              [118, 'Rebah'],
            ] as const
          ).map(([preset, tag]) => (
            <button
              key={preset}
              type="button"
              className={`angle-preset ${angle === preset ? 'is-active' : ''}`}
              aria-pressed={angle === preset}
              onClick={() => setAngle(preset)}
            >
              {preset}° {tag}
            </button>
          ))}
        </div>
        <label className="angle-label" htmlFor="angle">Sudut sandaran <output>{angle ?? 105}°</output></label>
        <input id="angle" type="range" min="90" max="120" value={angle ?? 105} aria-valuetext={`${angle ?? 105} derajat`}
          onChange={e => setAngle(e.target.valueAsNumber)} onPointerDown={() => setAngle(angle ?? 105)} />
        <p className="angle-note">Sudut 90° sampai 120° adalah simulasi garis sketsa kursi, bukan klaim uji ergonomi.</p>
        <button className="study-toggle" type="button" onClick={() => setAngle(angle === null ? 105 : null)}>
          {angle === null ? 'Lihat sketsa' : 'Kembali ke foto'}
        </button>
      </figcaption>
    </figure>
  );
}
