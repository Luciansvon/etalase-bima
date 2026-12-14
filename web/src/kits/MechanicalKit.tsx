import { MascotCat } from './MascotCat';

/**
 * Scene 01: Opening Workshop Desk
 * Architect lamp, chair blueprint on wall, coffee mug, drafting sheet, and Black Inventor Cat.
 */
export function OpeningWorkbenchSvg() {
  return (
    <div className="workshop-stage opening-stage">
      <svg
        viewBox="0 0 640 460"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="stage-svg"
        role="img"
        aria-label="Ilustrasi meja kerja workshop dengan lampu teknik, cetak biru kursi, cangkir, dan maskot kucing inventor."
      >
        {/* Subtle blueprint drafting grid behind board */}
        <g className="blueprint-grid-bg" stroke="#292C30" strokeOpacity="0.09" strokeWidth="1">
          <path d="M168 88 H436 M168 128 H436 M168 168 H436 M168 208 H436 M168 248 H436" />
          <path d="M188 72 V276 M228 72 V276 M268 72 V276 M308 72 V276 M348 72 V276 M388 72 V276" />
        </g>

        {/* Pinned blueprint sheet on wall */}
        <g className="hero-blueprint">
          <rect
            x="176"
            y="84"
            width="232"
            height="178"
            rx="4"
            fill="#F9F5EC"
            stroke="#292C30"
            strokeWidth="2.2"
          />
          {/* Tape clips */}
          <rect x="210" y="76" width="28" height="12" rx="2" fill="#E5D3B3" stroke="#292C30" strokeWidth="1.6" />
          <rect x="346" y="76" width="28" height="12" rx="2" fill="#E5D3B3" stroke="#292C30" strokeWidth="1.6" />

          {/* Chair sketch drawn progressively on scroll */}
          <g stroke="#292C30" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
            <path className="sketch-draw" d="M238 116 L316 112 L310 176 L242 180 Z" />
            <path className="sketch-draw" d="M242 180 L328 176 L354 196 L264 202 Z" />
            <path className="sketch-draw" d="M242 180 L236 238 M264 202 L260 246 M328 176 L326 232 M354 196 L350 242" />
          </g>
          {/* Burnt orange dimension callouts */}
          <g stroke="#E85D3F" strokeWidth="1.6" strokeLinecap="round">
            <path className="sketch-draw" d="M214 116 V238 M209 116 H219 M209 238 H219" />
            <path className="sketch-draw" d="M236 252 H350 M236 247 V257 M350 247 V257" />
          </g>
          <text x="190" y="182" fill="#C13E22" fontFamily="'JetBrains Mono', monospace" fontSize="11">
            780
          </text>
          <text x="282" y="250" fill="#C13E22" fontFamily="'JetBrains Mono', monospace" fontSize="11">
            520 mm
          </text>
        </g>

        {/* Warm lamp light cone */}
        <path
          className="lamp-glow"
          d="M174 112 L344 268 L138 296 Z"
          fill="#E85D3F"
          opacity="0.11"
        />

        {/* Architect Lamp */}
        <g className="hero-lamp" stroke="#292C30" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round">
          <path d="M62 356 L112 224 L172 104" />
          <path d="M74 356 L124 228 L180 112" strokeWidth="1.8" />
          <circle cx="118" cy="226" r="8" fill="#E5D3B3" />
          <circle cx="176" cy="108" r="7" fill="#E85D3F" />
          {/* Lamp shade */}
          <path d="M168 88 L216 112 C206 132, 182 142, 162 134 Z" fill="#292C30" />
          <ellipse cx="190" cy="122" rx="22" ry="9" transform="rotate(24 190 122)" fill="#F7C97E" />
          {/* Clamp base */}
          <rect x="48" y="352" width="44" height="16" rx="3" fill="#292C30" />
        </g>

        {/* Coffee mug with isometric cube emblem */}
        <g className="hero-mug" transform="translate(274, 306)">
          <rect x="0" y="10" width="44" height="48" rx="6" fill="#F9F5EC" stroke="#292C30" strokeWidth="2.4" />
          <path d="M44 20 C58 20, 58 46, 44 46" stroke="#292C30" strokeWidth="2.4" fill="none" />
          {/* Isometric cube emblem */}
          <path d="M22 24 L31 29 V39 L22 44 L13 39 V29 Z" stroke="#292C30" strokeWidth="1.6" fill="none" />
          <path d="M22 24 V34 M22 34 L31 29 M22 34 L13 29" stroke="#292C30" strokeWidth="1.4" />
          {/* Steam wisps */}
          <path className="mug-steam" d="M14 2 Q18 -8 14 -16 M28 4 Q32 -6 28 -14" stroke="#E85D3F" strokeWidth="1.8" strokeLinecap="round" />
        </g>

        {/* Stacked sketchbooks on right */}
        <g transform="translate(510, 322)" stroke="#292C30" strokeWidth="2.2">
          <rect x="0" y="24" width="104" height="18" rx="3" fill="#E5D3B3" />
          <rect x="6" y="8" width="96" height="16" rx="3" fill="#F9F5EC" />
          <path d="M14 16 H86" stroke="#E85D3F" strokeWidth="1.6" />
        </g>

        {/* Drafting Desk Surface */}
        <g className="hero-desk">
          <rect x="18" y="366" width="604" height="22" rx="4" fill="#EBE4D6" stroke="#292C30" strokeWidth="2.6" />
          {/* Blueprint paper unrolled on desk */}
          <path
            d="M114 366 L508 366 L540 416 L84 416 Z"
            fill="#F9F5EC"
            stroke="#292C30"
            strokeWidth="2.2"
          />
          <path
            className="sketch-draw"
            d="M146 382 H486 M132 398 H498 M230 374 L214 410 M380 374 L394 410"
            stroke="#292C30"
            strokeOpacity="0.28"
            strokeWidth="1.4"
          />
          {/* Handwritten margin note */}
          <text x="412" y="405" fill="#C13E22" fontFamily="'Space Grotesk', sans-serif" fontSize="18" fontWeight="700">
            rev 04 · cek sambungan!
          </text>
        </g>

        {/* Mascot Cat at Workbench */}
        <g transform="translate(372, 150) scale(0.92)">
          <MascotCat pose="drawing" />
        </g>
      </svg>
    </div>
  );
}

/**
 * Scene 03: AI & Software Processing Machine
 */
export function ProcessingMachineSvg() {
  return (
    <svg
      viewBox="0 0 540 340"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="stage-svg machine-svg"
      role="img"
      aria-label="Ilustrasi mesin pemrosesan modular dengan chip, jalur sinyal, dan maskot kucing inventor."
    >
      {/* Signal cables & circuit bus */}
      <g stroke="#292C30" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
        <path className="sketch-draw" d="M68 176 H142 V128 H194" />
        <path className="sketch-draw" d="M68 206 H156 V228 H194" />
        <path className="sketch-draw" d="M356 134 H414 V96 H472" />
        <path className="sketch-draw" d="M356 218 H426 V246 H472" />
      </g>

      {/* Moving data pulses along circuits */}
      <circle className="signal-node" cx="142" cy="128" r="6" fill="#E85D3F" stroke="#292C30" strokeWidth="1.8" />
      <circle className="signal-node" cx="414" cy="96" r="6" fill="#E85D3F" stroke="#292C30" strokeWidth="1.8" />
      <circle className="signal-node" cx="426" cy="246" r="6" fill="#292C30" />

      {/* Main Processing Chassis */}
      <rect x="194" y="84" width="162" height="178" rx="10" fill="#EBE4D6" stroke="#292C30" strokeWidth="2.6" />
      <rect x="210" y="100" width="130" height="72" rx="6" fill="#292C30" />

      {/* Core Chip Grid inside display */}
      <g stroke="#F4EFE5" strokeWidth="1.6">
        <rect x="246" y="114" width="58" height="44" rx="4" fill="#292C30" stroke="#E85D3F" strokeWidth="2.2" />
        <path d="M236 124 H246 M236 136 H246 M236 148 H246 M304 124 H314 M304 136 H314 M304 148 H314" />
        <path d="M262 106 V114 M275 106 V114 M288 106 V114 M262 158 V166 M275 158 V166 M288 158 V166" />
      </g>
      <text x="260" y="140" fill="#F4EFE5" fontFamily="'JetBrains Mono', monospace" fontSize="11" fontWeight="700">
        CORE
      </text>

      {/* Dials & indicators */}
      <g className="machine-dials">
        <circle cx="234" cy="212" r="18" fill="#F9F5EC" stroke="#292C30" strokeWidth="2.2" />
        <path className="dial-needle" d="M234 212 L245 201" stroke="#E85D3F" strokeWidth="2.6" strokeLinecap="round" />
        <circle cx="282" cy="212" r="18" fill="#F9F5EC" stroke="#292C30" strokeWidth="2.2" />
        <path className="dial-needle" d="M282 212 L273 199" stroke="#292C30" strokeWidth="2.4" strokeLinecap="round" />
        <rect x="312" y="198" width="26" height="28" rx="4" fill="#E85D3F" stroke="#292C30" strokeWidth="2" />
      </g>

      {/* Output label tags */}
      <g fontFamily="'JetBrains Mono', monospace" fontSize="11" fill="#292C30">
        <rect x="444" y="76" width="84" height="28" rx="4" fill="#F9F5EC" stroke="#292C30" strokeWidth="1.8" />
        <text x="454" y="94">AUDIT.md</text>
        <rect x="444" y="232" width="84" height="28" rx="4" fill="#F9F5EC" stroke="#292C30" strokeWidth="1.8" />
        <text x="454" y="250">SCENE.glb</text>
      </g>

      {/* Mascot operating the console */}
      <g transform="translate(10, 128) scale(0.82)">
        <MascotCat pose="operating" />
      </g>
    </svg>
  );
}

/**
 * Scene 04: Plugins & Engineering (Robotic arm, meshing gears, bolts, mascot assisting)
 */
export function MechanicalAssemblySvg() {
  return (
    <svg
      viewBox="0 0 540 340"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="stage-svg mechanical-svg"
      role="img"
      aria-label="Ilustrasi lengan mekanik, susunan roda gigi, baut modular, dan maskot kucing inventor membantu perakitan."
    >
      {/* Large Gear CW */}
      <g className="gear-cw" transform="translate(156, 152)">
        <circle cx="0" cy="0" r="56" fill="#EBE4D6" stroke="#292C30" strokeWidth="2.6" strokeDasharray="16 10" />
        <circle cx="0" cy="0" r="44" fill="#F9F5EC" stroke="#292C30" strokeWidth="2.2" />
        <circle cx="0" cy="0" r="14" fill="#E85D3F" stroke="#292C30" strokeWidth="2.2" />
        <path d="M-34 0 H-18 M18 0 H34 M0 -34 V-18 M0 18 V34" stroke="#292C30" strokeWidth="2.2" />
      </g>

      {/* Small Gear CCW */}
      <g className="gear-ccw" transform="translate(242, 206)">
        <circle cx="0" cy="0" r="36" fill="#E5D3B3" stroke="#292C30" strokeWidth="2.4" strokeDasharray="11 8" />
        <circle cx="0" cy="0" r="26" fill="#F9F5EC" stroke="#292C30" strokeWidth="2" />
        <circle cx="0" cy="0" r="9" fill="#292C30" />
      </g>

      {/* Articulated Robotic Arm */}
      <g className="robotic-arm" stroke="#292C30" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round">
        <rect x="382" y="254" width="112" height="24" rx="4" fill="#292C30" />
        <path d="M438 254 L410 156 L326 112" strokeWidth="14" stroke="#EBE4D6" />
        <path d="M438 254 L410 156 L326 112" strokeWidth="2.6" stroke="#292C30" />
        <circle cx="438" cy="248" r="12" fill="#E85D3F" />
        <circle cx="410" cy="156" r="10" fill="#E5D3B3" />
        {/* Gripper claw */}
        <path d="M326 112 L302 96 M326 112 L304 128" strokeWidth="3.2" />
      </g>

      {/* Floating modular bolts */}
      <g className="modular-bolts" stroke="#292C30" strokeWidth="2">
        <g transform="translate(284, 72)">
          <polygon points="10,0 20,6 20,18 10,24 0,18 0,6" fill="#F9F5EC" />
          <circle cx="10" cy="12" r="4" fill="#E85D3F" />
        </g>
        <g transform="translate(324, 212)">
          <polygon points="8,0 16,5 16,15 8,20 0,15 0,5" fill="#F9F5EC" />
          <circle cx="8" cy="10" r="3" fill="#292C30" />
        </g>
      </g>

      {/* Workbench rail */}
      <line x1="28" y1="284" x2="512" y2="284" stroke="#292C30" strokeWidth="2.6" />

      {/* Mascot assisting assembly */}
      <g transform="translate(14, 124) scale(0.78)">
        <MascotCat pose="pushing" />
      </g>
    </svg>
  );
}

/**
 * Scene 05: 3D & Motion Turntable (wireframe cube -> solid isometric form + motion paths & keyframes)
 */
export function TurntableWireframeSvg() {
  return (
    <svg
      viewBox="0 0 540 340"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="stage-svg turntable-svg"
      role="img"
      aria-label="Ilustrasi turntable 3D dengan kubus wireframe, kurva lintasan gerak, keyframe, dan maskot kucing inventor."
    >
      {/* Bezier motion path + keyframe diamonds */}
      <path
        className="sketch-draw"
        d="M84 104 C162 42, 314 38, 438 112"
        stroke="#E85D3F"
        strokeWidth="2.2"
        strokeDasharray="6 6"
      />
      <g className="keyframe-nodes">
        <polygon points="84,96 92,104 84,112 76,104" fill="#E85D3F" stroke="#292C30" strokeWidth="1.8" />
        <polygon points="262,56 270,64 262,72 254,64" fill="#F9F5EC" stroke="#292C30" strokeWidth="1.8" />
        <polygon points="438,104 446,112 438,120 430,112" fill="#E85D3F" stroke="#292C30" strokeWidth="1.8" />
      </g>

      {/* Turntable platform */}
      <g className="turntable-base">
        <ellipse cx="294" cy="256" rx="124" ry="30" fill="#EBE4D6" stroke="#292C30" strokeWidth="2.6" />
        <ellipse cx="294" cy="246" rx="110" ry="24" fill="#F9F5EC" stroke="#292C30" strokeWidth="2.2" />
        {/* Degree tick marks */}
        <path d="M294 270 V278 M210 264 L204 272 M378 264 L384 272" stroke="#E85D3F" strokeWidth="2" />
        <text x="276" y="294" fill="#4E535A" fontFamily="'JetBrains Mono', monospace" fontSize="11">
          360 deg
        </text>
      </g>

      {/* Wireframe Cube morphing to solid isometric cube */}
      <g className="turntable-cube" transform="translate(294, 162)">
        {/* Solid fill faces (animated opacity on scroll) */}
        <g className="cube-solid-faces">
          <polygon points="0,-56 54,-28 0,0 -54,-28" fill="#E5D3B3" />
          <polygon points="-54,-28 0,0 0,62 -54,34" fill="#EBE4D6" />
          <polygon points="54,-28 0,0 0,62 54,34" fill="#E85D3F" opacity="0.22" />
        </g>
        {/* Crisp wireframe edges */}
        <g stroke="#292C30" strokeWidth="2.4" strokeLinejoin="round">
          <polygon points="0,-56 54,-28 54,34 0,62 -54,34 -54,-28" />
          <path d="M-54,-28 L0,0 L54,-28 M0,0 V62" />
          {/* Internal dashed wireframe back edges */}
          <path d="M0,-56 V6 M0,6 L-54,34 M0,6 L54,34" strokeDasharray="4 4" strokeOpacity="0.45" />
        </g>
      </g>

      {/* Technical annotations */}
      <text x="372" y="154" fill="#C13E22" fontFamily="'Space Grotesk', sans-serif" fontSize="19" fontWeight="700">
        ease-out cubic
      </text>
      <text x="116" y="72" fill="#4E535A" fontFamily="'JetBrains Mono', monospace" fontSize="11">
        KF-01 · 24fps
      </text>

      {/* Mascot operating turntable */}
      <g transform="translate(16, 124) scale(0.82)">
        <MascotCat pose="operating" />
      </g>
    </svg>
  );
}
