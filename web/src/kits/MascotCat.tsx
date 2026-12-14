import type { SVGProps } from 'react';

export type MascotPose =
  | 'idle'
  | 'walking'
  | 'drawing'
  | 'pushing'
  | 'pulling'
  | 'operating'
  | 'inspecting'
  | 'sleeping';

interface MascotCatProps extends Omit<SVGProps<SVGSVGElement>, 'children'> {
  pose?: MascotPose;
  darkSurface?: boolean;
  label?: string;
}

/**
 * Modular SVG Black Inventor Cat Mascot (motlab-assets 2D rig convention).
 * Every anatomical group (tail, legs, torso, arms, head, ears, goggles, eyes, prop)
 * is an independent <g> with explicit class/data hooks so GSAP or CSS can animate them.
 */
export function MascotCat({
  pose = 'idle',
  darkSurface = false,
  label,
  width = 240,
  height = 240,
  className = '',
  ...rest
}: MascotCatProps) {
  const fur = darkSurface ? '#0f172a' : '#1e293b';
  const outline = darkSurface ? '#f8f9fb' : '#0f172a';
  const cream = '#ffffff';
  const overalls = '#cbd5e1';
  const orange = '#2563eb';
  const goggleRim = '#64748b';

  const isSleeping = pose === 'sleeping';

  const headTransform: Record<MascotPose, string> = {
    idle: 'translate(0, 0)',
    walking: 'translate(6, -4) rotate(5 120 88)',
    drawing: 'translate(-4, 6) rotate(-7 120 88)',
    pushing: 'translate(12, 8) rotate(10 120 88)',
    pulling: 'translate(-12, 4) rotate(-11 120 88)',
    operating: 'translate(2, 2) rotate(-3 120 88)',
    inspecting: 'translate(-2, 0) rotate(-4 120 88)',
    sleeping: 'translate(0, 42) rotate(-8 120 120)',
  };

  const armLTransform: Record<MascotPose, string> = {
    idle: 'rotate(0 92 152)',
    walking: 'rotate(-24 92 152)',
    drawing: 'rotate(18 92 152)',
    pushing: 'rotate(-48 92 152) translate(14 -6)',
    pulling: 'rotate(36 92 152)',
    operating: 'rotate(-32 92 152)',
    inspecting: 'rotate(-28 92 152)',
    sleeping: 'translate(0 38) rotate(12 92 152)',
  };

  const armRTransform: Record<MascotPose, string> = {
    idle: 'rotate(0 148 152)',
    walking: 'rotate(26 148 152)',
    drawing: 'rotate(-36 148 152)',
    pushing: 'rotate(-56 148 152) translate(12 -8)',
    pulling: 'rotate(44 148 152)',
    operating: 'rotate(-38 148 152)',
    inspecting: 'rotate(-16 148 152)',
    sleeping: 'translate(0 38) rotate(-14 148 152)',
  };

  const legLTransform: Record<MascotPose, string> = {
    idle: 'rotate(0 104 198)',
    walking: 'rotate(24 104 198)',
    drawing: 'rotate(0 104 198)',
    pushing: 'rotate(28 104 198)',
    pulling: 'rotate(-22 104 198)',
    operating: 'rotate(0 104 198)',
    inspecting: 'rotate(0 104 198)',
    sleeping: 'translate(0 10)',
  };

  const legRTransform: Record<MascotPose, string> = {
    idle: 'rotate(0 136 198)',
    walking: 'rotate(-22 136 198)',
    drawing: 'rotate(0 136 198)',
    pushing: 'rotate(-16 136 198)',
    pulling: 'rotate(18 136 198)',
    operating: 'rotate(0 136 198)',
    inspecting: 'rotate(0 136 198)',
    sleeping: 'translate(0 10)',
  };

  return (
    <svg
      width={width}
      height={height}
      viewBox="0 0 240 240"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={`mascot-svg mascot-pose-${pose} ${className}`.trim()}
      role={label ? 'img' : undefined}
      aria-label={label}
      aria-hidden={label ? undefined : true}
      {...rest}
    >
      {/* Tail (back layer, independent pivot at 154, 184) */}
      <g className="mascot-tail" data-part="tail">
        <path
          d={
            isSleeping
              ? 'M158 194 C190 198, 206 184, 200 166 C195 152, 180 154, 176 164'
              : 'M152 184 C184 182, 198 154, 190 128 C185 112, 172 110, 168 122'
          }
          stroke={fur}
          strokeWidth="13"
          strokeLinecap="round"
        />
        {darkSurface && (
          <path
            d={
              isSleeping
                ? 'M158 194 C190 198, 206 184, 200 166 C195 152, 180 154, 176 164'
                : 'M152 184 C184 182, 198 154, 190 128 C185 112, 172 110, 168 122'
            }
            stroke={outline}
            strokeWidth="1.5"
            strokeLinecap="round"
            opacity="0.7"
          />
        )}
      </g>

      {/* Legs */}
      {!isSleeping && (
        <g className="mascot-legs" data-part="legs">
          <g transform={legLTransform[pose]} className="mascot-leg-l">
            <path
              d="M98 194 L94 218 C94 224, 108 225, 110 218 L112 194 Z"
              fill={fur}
              stroke={outline}
              strokeWidth="2.4"
              strokeLinejoin="round"
            />
            <ellipse cx="101" cy="221" rx="9" ry="5" fill={cream} stroke={outline} strokeWidth="2.2" />
          </g>
          <g transform={legRTransform[pose]} className="mascot-leg-r">
            <path
              d="M128 194 L130 218 C130 224, 144 225, 146 218 L142 194 Z"
              fill={fur}
              stroke={outline}
              strokeWidth="2.4"
              strokeLinejoin="round"
            />
            <ellipse cx="139" cy="221" rx="9" ry="5" fill={cream} stroke={outline} strokeWidth="2.2" />
          </g>
        </g>
      )}

      {/* Torso + Workshop Overalls */}
      <g className="mascot-torso" data-part="torso">
        {isSleeping ? (
          <path
            d="M52 196 C52 154, 96 146, 134 152 C172 158, 192 174, 190 198 Z"
            fill={fur}
            stroke={outline}
            strokeWidth="2.4"
            strokeLinejoin="round"
          />
        ) : (
          <>
            <path
              d="M84 136 C82 162, 84 194, 92 200 L148 200 C156 194, 158 162, 156 136 Z"
              fill={fur}
              stroke={outline}
              strokeWidth="2.4"
              strokeLinejoin="round"
            />
            <path
              d="M92 156 L148 156 L146 198 L94 198 Z"
              fill={overalls}
              stroke={outline}
              strokeWidth="2.2"
              strokeLinejoin="round"
            />
            <path
              d="M98 136 L104 158 M142 136 L136 158"
              stroke={overalls}
              strokeWidth="7"
              strokeLinecap="round"
            />
            <path
              d="M98 136 L104 158 M142 136 L136 158"
              stroke={outline}
              strokeWidth="2"
              strokeLinecap="round"
            />
            <circle cx="104" cy="160" r="3" fill={orange} stroke={outline} strokeWidth="1.5" />
            <circle cx="136" cy="160" r="3" fill={orange} stroke={outline} strokeWidth="1.5" />
            <rect
              x="108"
              y="170"
              width="24"
              height="16"
              rx="3"
              fill={cream}
              stroke={outline}
              strokeWidth="1.8"
            />
            <path d="M113 176 L127 176 M113 181 L122 181" stroke={outline} strokeWidth="1.4" strokeLinecap="round" />
          </>
        )}
      </g>

      {/* Left Arm */}
      <g className="mascot-arm-l" data-part="arm_l" transform={armLTransform[pose]}>
        <path
          d="M90 148 C72 154, 62 168, 66 180 C70 189, 84 188, 90 176"
          fill={fur}
          stroke={outline}
          strokeWidth="2.4"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <circle cx="72" cy="180" r="7" fill={cream} stroke={outline} strokeWidth="2" />
      </g>

      {/* Head Group */}
      <g className="mascot-head" data-part="head" transform={headTransform[pose]}>
        <g className="mascot-ears" data-part="ears">
          <path
            d="M78 72 L68 34 L104 54 Z"
            fill={fur}
            stroke={outline}
            strokeWidth="2.4"
            strokeLinejoin="round"
          />
          <path d="M79 64 L74 44 L94 55 Z" fill={orange} opacity="0.55" />
          <path
            d="M162 72 L172 34 L136 54 Z"
            fill={fur}
            stroke={outline}
            strokeWidth="2.4"
            strokeLinejoin="round"
          />
          <path d="M161 64 L166 44 L146 55 Z" fill={orange} opacity="0.55" />
        </g>

        <g className="mascot-pencil" data-part="pencil">
          <path
            d="M150 96 L186 76 L190 83 L154 103 Z"
            fill="#E5B95C"
            stroke={outline}
            strokeWidth="2"
            strokeLinejoin="round"
          />
          <path d="M186 76 L196 74 L190 83 Z" fill={cream} stroke={outline} strokeWidth="1.6" />
          <circle cx="195" cy="75" r="1.5" fill={outline} />
        </g>

        <ellipse
          cx="120"
          cy="94"
          rx="48"
          ry="40"
          fill={fur}
          stroke={outline}
          strokeWidth="2.6"
        />

        <g stroke={outline} strokeWidth="1.8" strokeLinecap="round">
          <path d="M62 96 L78 98 M60 106 L78 105" />
          <path d="M178 96 L162 98 M180 106 L162 105" />
        </g>

        <g className="mascot-eyes" data-part="eyes">
          {isSleeping ? (
            <>
              <path d="M96 104 Q104 111 112 104" stroke={cream} strokeWidth="3" strokeLinecap="round" />
              <path d="M128 104 Q136 111 144 104" stroke={cream} strokeWidth="3" strokeLinecap="round" />
            </>
          ) : (
            <>
              <ellipse cx="104" cy="100" rx="6.5" ry="9" fill={cream} />
              <ellipse cx="136" cy="100" rx="6.5" ry="9" fill={cream} />
              <circle cx="106" cy="97" r="2.2" fill={fur} />
              <circle cx="138" cy="97" r="2.2" fill={fur} />
            </>
          )}
          <path d="M117 110 L123 110 L120 114 Z" fill={orange} />
          <path
            d="M114 117 Q120 121 126 117"
            stroke={cream}
            strokeWidth="2"
            strokeLinecap="round"
            opacity={isSleeping ? 0.65 : 0.9}
          />
        </g>

        <g className="mascot-goggles" data-part="goggles">
          <path d="M74 74 L166 74" stroke={outline} strokeWidth="5" strokeLinecap="round" />
          <path d="M74 74 L166 74" stroke={goggleRim} strokeWidth="2.4" strokeLinecap="round" />
          <ellipse cx="102" cy="72" rx="16" ry="13" fill={goggleRim} stroke={outline} strokeWidth="2.4" />
          <ellipse cx="102" cy="72" rx="11" ry="8.5" fill={cream} stroke={outline} strokeWidth="1.8" />
          <path d="M96 68 L104 75" stroke={orange} strokeWidth="2" strokeLinecap="round" opacity="0.65" />
          <ellipse cx="138" cy="72" rx="16" ry="13" fill={goggleRim} stroke={outline} strokeWidth="2.4" />
          <ellipse cx="138" cy="72" rx="11" ry="8.5" fill={cream} stroke={outline} strokeWidth="1.8" />
          <path d="M132 68 L140 75" stroke={orange} strokeWidth="2" strokeLinecap="round" opacity="0.65" />
          <path d="M118 72 L122 72" stroke={outline} strokeWidth="3.2" strokeLinecap="round" />
        </g>
      </g>

      {/* Right Arm + Pose-Specific Workshop Prop */}
      <g className="mascot-arm-r" data-part="arm_r" transform={armRTransform[pose]}>
        <path
          d="M150 148 C168 154, 178 168, 174 180 C170 189, 156 188, 150 176"
          fill={fur}
          stroke={outline}
          strokeWidth="2.4"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <circle cx="168" cy="180" r="7" fill={cream} stroke={outline} strokeWidth="2" />

        {pose === 'walking' && (
          <g className="mascot-prop-blueprint" transform="translate(154, 134) rotate(-18)">
            <rect x="0" y="0" width="54" height="22" rx="9" fill={cream} stroke={outline} strokeWidth="2.2" />
            <ellipse cx="48" cy="11" rx="5" ry="9" fill="#E8DFCE" stroke={outline} strokeWidth="1.8" />
            <path d="M12 6 L34 6 M12 13 L30 13" stroke={orange} strokeWidth="1.6" strokeLinecap="round" />
          </g>
        )}

        {pose === 'inspecting' && (
          <g className="mascot-prop-clipboard" transform="translate(148, 148) rotate(8)">
            <rect x="0" y="0" width="38" height="48" rx="4" fill={overalls} stroke={outline} strokeWidth="2.2" />
            <rect x="5" y="7" width="28" height="36" fill={cream} stroke={outline} strokeWidth="1.4" />
            <rect x="12" y="-3" width="14" height="7" rx="2" fill={orange} stroke={outline} strokeWidth="1.6" />
            <path d="M10 16 L28 16 M10 24 L26 24 M10 32 L22 32" stroke={outline} strokeWidth="1.6" strokeLinecap="round" />
          </g>
        )}

        {pose === 'drawing' && (
          <g className="mascot-prop-stylus" transform="translate(166, 172) rotate(32)">
            <rect x="0" y="0" width="36" height="7" rx="2" fill={orange} stroke={outline} strokeWidth="1.8" />
            <path d="M36 0 L44 3.5 L36 7 Z" fill={cream} stroke={outline} strokeWidth="1.6" />
          </g>
        )}
      </g>

      {isSleeping && (
        <g className="mascot-zzz" fill={orange} fontFamily="'Space Grotesk', sans-serif" fontWeight="700">
          <text x="164" y="128" fontSize="22">z</text>
          <text x="180" y="110" fontSize="26">z</text>
          <text x="198" y="90" fontSize="30">Z</text>
        </g>
      )}
    </svg>
  );
}
