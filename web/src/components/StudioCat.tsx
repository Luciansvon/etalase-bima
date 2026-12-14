import { useEffect, useRef } from 'react';
import { Artwork } from './Artwork';

// Joint locations in the two drawings, in the artwork's own coordinates.
const poses = {
  desk: {
    eyes: [[839,306,18,47,16],[902,320,19,49,16]], center:[871,314],
    ear: 'M944 242 Q978 221 999 220 Q1011 219 1011 242 Q1010 276 997 307 L980 294 Q986 266 944 242Z',
    rim: 'M936 196H1017V297L996 304L984 292Q989 266 944 243Z',
    pivot: '976px 269px', heart: 'translate(920 215)', fur: [-869,-345]
  },
  board: {
    eyes: [[524,200,-15,33,16],[569.5,193.5,-17,31,13]], center:[547,197],
    ear: 'M454 180Q448 156 452 139Q455 127 487 143Q456 157 464 174Z',
    rim: 'M448 125H491L485 143Q458 156 464 174L454 181H448Z',
    pivot: '464px 164px', heart: 'translate(494 126) scale(.82)', fur: [-489,-192]
  }
} as const;

export function StudioCat({ panel, lamp = false }: { panel: keyof typeof poses; lamp?: boolean }) {
  const pose = poses[panel];
  const gaze = useRef<SVGGElement>(null);
  const stage = useRef<HTMLDivElement>(null);
  const previousLamp = useRef(lamp);

  function reactToTouch(pet: boolean) {
    const root = stage.current;
    if (!root) return;
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    function play(selector: string, frames: Keyframe[], duration: number) {
      root?.querySelectorAll(selector).forEach(el => {
        el.getAnimations().forEach(anim => anim.cancel());
        el.animate(frames, { duration, easing: 'ease-in-out' });
      });
    }
    if (pet) play('.cat-heart', reduce ? [{opacity:1},{opacity:1}] : [
      { opacity:0,transform:'scale(.3)' },
      { opacity:1,transform:'translateY(-6px) scale(1.08)',offset:.26 },
      { opacity:1,transform:'translateY(-12px) scale(.97)',offset:.68 },
      { opacity:0,transform:'translateY(-25px) scale(.9)' },
    ], 1050);
    if (reduce) return;
    play('.cat-eye', [{transform:'scaleY(1)'},{transform:'scaleY(.08)',offset:.26},
      {transform:'scaleY(.08)',offset:.67},{transform:'scaleY(1)'}], pet ? 490 : 250);
    play('.cat-ear', [0, -10, 4, -6, 0].map(deg=>({transform:`rotate(${panel==='desk'?deg:-deg}deg)`})), 630);
    play('.cat-tail', [0, -8, 1, -5, 0].map(deg=>({transform:`rotate(${deg}deg)`})), 1100);
  }

  useEffect(() => {
    if (previousLamp.current !== lamp) reactToTouch(false);
    previousLamp.current = lamp;
  }, [lamp]);

  useEffect(() => {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)');
    function look(e: PointerEvent) {
      const group = gaze.current;
      if (!group || reduce.matches) return;
      const matrix = group.ownerSVGElement?.getScreenCTM();
      if (!matrix) return;
      const pos = new DOMPoint(e.clientX, e.clientY).matrixTransform(matrix.inverse());
      const dx = pos.x - pose.center[0], dy = pos.y - pose.center[1];
      const factor = (panel === 'desk' ? 6 : 4) / Math.max(110, Math.hypot(dx, dy));
      group.setAttribute('transform', `translate(${dx*factor} ${dy*factor})`);
    }
    const reset = () => gaze.current?.removeAttribute('transform');
    window.addEventListener('pointermove', look);
    document.addEventListener('pointerleave', reset);
    window.addEventListener('blur', reset);
    reduce.addEventListener('change', reset);
    return () => {
      window.removeEventListener('pointermove', look);
      document.removeEventListener('pointerleave', reset);
      window.removeEventListener('blur', reset);
      reduce.removeEventListener('change', reset);
    };
  }, [panel, pose]);

  const original = '#sheet-' + panel;
  return (
    <div className={`studio-cat cat-${panel}`} ref={stage}>
      <Artwork panel={panel} label={panel === 'desk' ? 'Kucing di meja kerja dengan sketsa kursi.' : 'Kucing mencatat ukuran furnitur di depan papan gambar.'}>
        <defs>
          <pattern id="fur" patternUnits="userSpaceOnUse" width="15" height="15">
            <use href={original} x={pose.fur[0]} y={pose.fur[1]} />
          </pattern>
          <clipPath id="ear-rim"><path d={pose.rim} /></clipPath>
          <clipPath id="ear"><path d={pose.ear} /></clipPath>
          <clipPath id="tail"><path d="M1006 435L1004 399Q1011 352 1066 353Q1104 355 1104 390Q1102 408 1080 408Q1042 392 1043 436Z" /></clipPath>
        </defs>
        <g clipPath="url(#ear-rim)">
          <path d={pose.ear} fill="#f8f9fb" />
          <path fill="url(#fur)" d={panel === 'desk'
            ? 'M941 245L956 237L986 257L1000 301L980 303Z'
            : 'M454 179L459 162L470 147L482 142L486 146L461 181Z'} />
          <g className="cat-ear" transform-origin={pose.pivot}>
            <g clipPath="url(#ear)"><use href={original} /></g>
          </g>
        </g>
        {panel === 'desk' && (
          <g>
            <path fill="#f8f9fb" d="M1009 430L1005 401Q1012 347 1067 352L1094 352 1105 379 1104 406 1052 409 1043 423 1035 428Z" />
            <g className="cat-tail" transform-origin="1024px 425px">
              <g clipPath="url(#tail)"><use href={original} /></g>
            </g>
          </g>
        )}
        {pose.eyes.map(([x,y,r,h,w])=>(
          <rect key={x} transform={`translate(${x} ${y}) rotate(${r})`} x={-w/2-4} y={-h/2-3} width={w+8} height={h+6} rx={(w+8)/2} fill="url(#fur)" />
        ))}
        <g ref={gaze} className="cat-gaze">
          {pose.eyes.map(([x,y,r,h,w])=>(
            <g key={x} transform={`translate(${x} ${y}) rotate(${r})`}>
              <rect className="cat-eye" x={-w/2} y={-h/2} width={w} height={h} rx={w/2} fill="#ffffff" stroke="#0f172a" strokeWidth="1.2" />
            </g>
          ))}
        </g>
        <g transform={pose.heart}>
          <path className="cat-heart" opacity="0" fill="#2563eb" stroke="#1e3a8a" strokeWidth="1.4"
            d="M0 11C-30-5-9-21 0-9C10-21 29-5 0 11Z" />
        </g>
      </Artwork>
      <button type="button" aria-label="Elus kucing" className="pet-cat" title="Elus kucing" onClick={() => reactToTouch(true)} />
    </div>
  );
}
