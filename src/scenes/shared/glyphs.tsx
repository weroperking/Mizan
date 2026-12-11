import React from 'react';
import { boxFaces, iso, pts, shade } from '../../lib/iso';

// Shared isometric SVG actor glyphs for Mizan scenes.
// Every glyph draws cleanly around local origin (0, 0) so ActorGroup translate(x, y) places it accurately.

export const IsoPlatform: React.FC<{
  w?: number;
  d?: number;
  h?: number;
  s?: number;
  topFill?: string;
  leftFill?: string;
  rightFill?: string;
  hatched?: boolean;
  label?: string;
}> = ({
  w = 2.2,
  d = 2.2,
  h = 0.28,
  s = 34,
  topFill = 'var(--iso-platform-top)',
  leftFill = 'var(--iso-platform-left)',
  rightFill = 'var(--iso-platform-right)',
  hatched = false,
  label,
}) => {
  const faces = boxFaces(-w / 2, -d / 2, 0, w, d, h, s);
  const labelPos = iso(0, d / 2 + 0.45, 0, s);

  return (
    <g>
      <polygon points={faces.left} fill={leftFill} stroke="var(--iso-stroke)" strokeWidth={1} />
      <polygon points={faces.right} fill={rightFill} stroke="var(--iso-stroke)" strokeWidth={1} />
      <polygon points={faces.top} fill={topFill} stroke="var(--iso-stroke)" strokeWidth={1} />
      {hatched && <polygon points={faces.top} fill="url(#hatch-restricted)" />}
      {label && (
        <text
          x={labelPos.x}
          y={labelPos.y + 8}
          textAnchor="middle"
          fontSize="11"
          fontWeight="600"
          fill="var(--ink-2)"
        >
          {label}
        </text>
      )}
    </g>
  );
};

export const ContactShadow: React.FC<{ rx?: number; ry?: number; cy?: number }> = ({
  rx = 18,
  ry = 9,
  cy = 2,
}) => (
  <ellipse cx={0} cy={cy} rx={rx} ry={ry} fill="var(--iso-shadow)" />
);

export const CoinGlyph: React.FC<{ color?: string; scale?: number; label?: string }> = ({
  color = '#D49B38',
  scale = 1,
  label,
}) => (
  <g transform={`scale(${scale})`}>
    <ContactShadow rx={11} ry={6} cy={4} />
    <ellipse cx={0} cy={2} rx={10} ry={5.5} fill={shade(color, -0.24)} stroke="var(--iso-stroke)" strokeWidth={0.8} />
    <ellipse cx={0} cy={-1} rx={10} ry={5.5} fill={color} stroke="var(--iso-stroke)" strokeWidth={0.8} />
    <ellipse cx={0} cy={-1} rx={6.5} ry={3.3} fill="none" stroke={shade(color, 0.35)} strokeWidth={0.9} />
    {label && (
      <text x={0} y={-11} textAnchor="middle" fontSize="10" fontWeight="700" className="svg-mono">
        {label}
      </text>
    )}
  </g>
);

export const CoinStackGlyph: React.FC<{ count?: number; color?: string; label?: string }> = ({
  count = 4,
  color = '#D49B38',
  label,
}) => {
  const n = Math.max(1, Math.min(8, count));
  return (
    <g>
      <ContactShadow rx={13} ry={7} cy={4} />
      {Array.from({ length: n }).map((_, i) => {
        const y = -i * 4.5;
        return (
          <g key={i} transform={`translate(0, ${y})`}>
            <ellipse cx={0} cy={2} rx={11} ry={6} fill={shade(color, -0.24)} stroke="var(--iso-stroke)" strokeWidth={0.7} />
            <ellipse cx={0} cy={-0.5} rx={11} ry={6} fill={i === n - 1 ? shade(color, 0.12) : color} stroke="var(--iso-stroke)" strokeWidth={0.7} />
          </g>
        );
      })}
      {label && (
        <text x={0} y={-n * 4.5 - 10} textAnchor="middle" fontSize="10" fontWeight="700" className="svg-mono">
          {label}
        </text>
      )}
    </g>
  );
};

export const MoneyBagGlyph: React.FC<{ color?: string; label?: string }> = ({
  color = '#C6923A',
  label,
}) => (
  <g>
    <ContactShadow rx={15} ry={8} cy={5} />
    <path
      d="M -12 2 C -14 -7 -9 -14 -4 -17 L -7 -23 L 7 -23 L 4 -17 C 9 -14 14 -7 12 2 C 10 7 -10 7 -12 2 Z"
      fill={color}
      stroke="var(--iso-stroke)"
      strokeWidth={1}
    />
    <rect x={-5} y={-18} width={10} height={3} rx={1.5} fill={shade(color, -0.28)} />
    <circle cx={0} cy={-5} r={5} fill={shade(color, 0.25)} opacity={0.45} />
    {label && (
      <text x={0} y={18} textAnchor="middle" fontSize="10" fontWeight="600">
        {label}
      </text>
    )}
  </g>
);

export const BankBuildingGlyph: React.FC<{ color?: string }> = ({ color = '#4D7C78' }) => {
  const base = boxFaces(-0.9, -0.9, 0, 1.8, 1.8, 1.25, 24);
  const roof = boxFaces(-1.0, -1.0, 1.25, 2.0, 2.0, 0.24, 24);
  return (
    <g filter="url(#mizan-soft-shadow)">
      <polygon points={base.left} fill={shade(color, -0.14)} stroke="var(--iso-stroke)" strokeWidth={1} />
      <polygon points={base.right} fill={shade(color, -0.26)} stroke="var(--iso-stroke)" strokeWidth={1} />
      <polygon points={base.top} fill={color} stroke="var(--iso-stroke)" strokeWidth={1} />
      {/* Pillars on front-left facade */}
      {[-0.55, -0.15, 0.25, 0.65].map((px, i) => {
        const p1 = iso(px, 0.91, 0.08, 24);
        const p2 = iso(px, 0.91, 1.15, 24);
        return (
          <line
            key={i}
            x1={p1.x}
            y1={p1.y}
            x2={p2.x}
            y2={p2.y}
            stroke="#FAF8F4"
            strokeWidth={2.5}
            strokeLinecap="round"
            opacity={0.85}
          />
        );
      })}
      <polygon points={roof.left} fill={shade(color, 0.15)} stroke="var(--iso-stroke)" strokeWidth={1} />
      <polygon points={roof.right} fill={shade(color, -0.05)} stroke="var(--iso-stroke)" strokeWidth={1} />
      <polygon points={roof.top} fill={shade(color, 0.3)} stroke="var(--iso-stroke)" strokeWidth={1} />
    </g>
  );
};

export const ShopGlyph: React.FC<{ color?: string; awning?: string }> = ({
  color = '#C87D55',
  awning = '#B4474B',
}) => {
  const base = boxFaces(-0.85, -0.85, 0, 1.7, 1.7, 1.05, 24);
  const topAwning = boxFaces(-0.92, 0.45, 0.65, 1.84, 0.65, 0.22, 24);
  return (
    <g filter="url(#mizan-soft-shadow)">
      <polygon points={base.left} fill={shade(color, -0.12)} stroke="var(--iso-stroke)" strokeWidth={1} />
      <polygon points={base.right} fill={shade(color, -0.24)} stroke="var(--iso-stroke)" strokeWidth={1} />
      <polygon points={base.top} fill={shade(color, 0.2)} stroke="var(--iso-stroke)" strokeWidth={1} />
      {/* Awning */}
      <polygon points={topAwning.left} fill={shade(awning, -0.15)} stroke="var(--iso-stroke)" strokeWidth={0.9} />
      <polygon points={topAwning.right} fill={shade(awning, -0.25)} stroke="var(--iso-stroke)" strokeWidth={0.9} />
      <polygon points={topAwning.top} fill={awning} stroke="var(--iso-stroke)" strokeWidth={0.9} />
    </g>
  );
};

export const HouseGlyph: React.FC<{ color?: string; roofColor?: string }> = ({
  color = '#D8CFC0',
  roofColor = '#8B5A3C',
}) => {
  const wall = boxFaces(-0.8, -0.8, 0, 1.6, 1.6, 0.9, 24);
  const pPeak = iso(0, 0, 1.55, 24);
  const c1 = iso(-0.85, -0.85, 0.9, 24);
  const c2 = iso(0.85, -0.85, 0.9, 24);
  const c3 = iso(0.85, 0.85, 0.9, 24);
  const c4 = iso(-0.85, 0.85, 0.9, 24);
  return (
    <g filter="url(#mizan-soft-shadow)">
      <polygon points={wall.left} fill={shade(color, -0.12)} stroke="var(--iso-stroke)" strokeWidth={1} />
      <polygon points={wall.right} fill={shade(color, -0.24)} stroke="var(--iso-stroke)" strokeWidth={1} />
      <polygon points={pts([c4, c3, pPeak])} fill={shade(roofColor, -0.12)} stroke="var(--iso-stroke)" strokeWidth={1} />
      <polygon points={pts([c3, c2, pPeak])} fill={shade(roofColor, -0.25)} stroke="var(--iso-stroke)" strokeWidth={1} />
      <polygon points={pts([c1, c4, pPeak])} fill={roofColor} stroke="var(--iso-stroke)" strokeWidth={1} />
      <polygon points={pts([c2, c1, pPeak])} fill={shade(roofColor, 0.12)} stroke="var(--iso-stroke)" strokeWidth={1} />
    </g>
  );
};

export const CivicBuildingGlyph: React.FC<{ color?: string; kind?: 'school' | 'hospital' }> = ({
  color = '#557A95',
  kind = 'school',
}) => {
  const body = boxFaces(-0.95, -0.75, 0, 1.9, 1.5, 1.15, 22);
  const badgePos = iso(0, 0.76, 0.65, 22);
  return (
    <g filter="url(#mizan-soft-shadow)">
      <polygon points={body.left} fill={shade(color, -0.12)} stroke="var(--iso-stroke)" strokeWidth={1} />
      <polygon points={body.right} fill={shade(color, -0.24)} stroke="var(--iso-stroke)" strokeWidth={1} />
      <polygon points={body.top} fill={shade(color, 0.22)} stroke="var(--iso-stroke)" strokeWidth={1} />
      {kind === 'hospital' ? (
        <g transform={`translate(${badgePos.x}, ${badgePos.y})`}>
          <rect x={-5} y={-2} width={10} height={4} fill="#FAF8F4" />
          <rect x={-2} y={-5} width={4} height={10} fill="#FAF8F4" />
        </g>
      ) : (
        <circle cx={badgePos.x} cy={badgePos.y} r={4.5} fill="#E3B35A" />
      )}
    </g>
  );
};

export const CarGlyph: React.FC<{ color?: string; damaged?: boolean }> = ({
  color = '#2C6E7F',
  damaged = false,
}) => {
  const chassis = boxFaces(-0.75, -0.42, 0.12, 1.5, 0.84, 0.36, 24);
  const cabin = boxFaces(-0.35, -0.36, 0.48, 0.78, 0.72, 0.28, 24);
  const w1 = iso(-0.42, 0.44, 0.1, 24);
  const w2 = iso(0.42, 0.44, 0.1, 24);
  return (
    <g filter="url(#mizan-soft-shadow)">
      <ContactShadow rx={18} ry={8} cy={6} />
      <polygon points={chassis.left} fill={shade(color, -0.12)} stroke="var(--iso-stroke)" strokeWidth={0.9} />
      <polygon points={chassis.right} fill={shade(color, -0.24)} stroke="var(--iso-stroke)" strokeWidth={0.9} />
      <polygon points={chassis.top} fill={color} stroke="var(--iso-stroke)" strokeWidth={0.9} />
      <polygon points={cabin.left} fill={shade(color, 0.15)} stroke="var(--iso-stroke)" strokeWidth={0.9} />
      <polygon points={cabin.right} fill={shade(color, -0.05)} stroke="var(--iso-stroke)" strokeWidth={0.9} />
      <polygon points={cabin.top} fill={shade(color, 0.32)} stroke="var(--iso-stroke)" strokeWidth={0.9} />
      <circle cx={w1.x} cy={w1.y} r={4.5} fill="#23272B" stroke="#ECEAE4" strokeWidth={1} />
      <circle cx={w2.x} cy={w2.y} r={4.5} fill="#23272B" stroke="#ECEAE4" strokeWidth={1} />
      {damaged && (
        <g transform="translate(0, -24)">
          <polygon points="0,-10 10,7 -10,7" fill="var(--rose)" stroke="#FFFFFF" strokeWidth={1.2} />
          <text x={0} y={4} textAnchor="middle" fontSize="10" fontWeight="700" fill="#FFFFFF">
            !
          </text>
        </g>
      )}
    </g>
  );
};

export const WheatSackGlyph: React.FC<{ color?: string; label?: string }> = ({
  color = '#C9A86A',
  label,
}) => (
  <g>
    <ContactShadow rx={13} ry={7} cy={4} />
    <path
      d="M -11 2 C -12 -9 -7 -16 0 -17 C 7 -16 12 -9 11 2 C 8 6 -8 6 -11 2 Z"
      fill={color}
      stroke="var(--iso-stroke)"
      strokeWidth={1}
    />
    <path d="M -5 -16 L -7 -21 L 7 -21 L 5 -16 Z" fill={shade(color, -0.15)} stroke="var(--iso-stroke)" strokeWidth={0.9} />
    <line x1={-4} y1={-9} x2={4} y2={-9} stroke={shade(color, -0.3)} strokeWidth={1.2} />
    {label && (
      <text x={0} y={17} textAnchor="middle" fontSize="10" fontWeight="600">
        {label}
      </text>
    )}
  </g>
);

export const LedgerBookGlyph: React.FC<{ color?: string }> = ({ color = '#4A5D6E' }) => {
  const cover = boxFaces(-0.7, -0.9, 0, 1.4, 1.8, 0.25, 22);
  const pages = boxFaces(-0.62, -0.82, 0.22, 1.24, 1.64, 0.14, 22);
  return (
    <g filter="url(#mizan-soft-shadow)">
      <polygon points={cover.left} fill={shade(color, -0.15)} stroke="var(--iso-stroke)" strokeWidth={0.9} />
      <polygon points={cover.right} fill={shade(color, -0.25)} stroke="var(--iso-stroke)" strokeWidth={0.9} />
      <polygon points={cover.top} fill={color} stroke="var(--iso-stroke)" strokeWidth={0.9} />
      <polygon points={pages.left} fill="#EDE9DF" stroke="var(--iso-stroke)" strokeWidth={0.7} />
      <polygon points={pages.right} fill="#DFD9CC" stroke="var(--iso-stroke)" strokeWidth={0.7} />
      <polygon points={pages.top} fill="#FAF8F4" stroke="var(--iso-stroke)" strokeWidth={0.7} />
    </g>
  );
};

export const ScaleGlyph: React.FC<{ tilt?: number }> = ({ tilt = 0 }) => (
  <g>
    <ContactShadow rx={15} ry={7} cy={6} />
    <ellipse cx={0} cy={4} rx={12} ry={5} fill="var(--gold)" stroke="var(--iso-stroke)" strokeWidth={1} />
    <line x1={0} y1={4} x2={0} y2={-26} stroke="var(--gold)" strokeWidth={3} strokeLinecap="round" />
    <g transform={`translate(0, -24) rotate(${tilt})`}>
      <line x1={-22} y1={0} x2={22} y2={0} stroke="var(--gold)" strokeWidth={2.5} strokeLinecap="round" />
      <line x1={-20} y1={0} x2={-20} y2={13} stroke="var(--ink-2)" strokeWidth={1} />
      <ellipse cx={-20} cy={14} rx={7} ry={3} fill="var(--gold-soft)" stroke="var(--gold)" strokeWidth={1.2} />
      <line x1={20} y1={0} x2={20} y2={13} stroke="var(--ink-2)" strokeWidth={1} />
      <ellipse cx={20} cy={14} rx={7} ry={3} fill="var(--gold-soft)" stroke="var(--gold)" strokeWidth={1.2} />
    </g>
  </g>
);

export const ShieldGlyph: React.FC<{ color?: string; label?: string }> = ({
  color = '#0F766E',
  label,
}) => (
  <g filter="url(#mizan-soft-shadow)">
    <path
      d="M 0 -20 L 16 -14 L 14 2 C 12 12 0 19 0 19 C 0 19 -12 12 -14 2 L -16 -14 Z"
      fill={color}
      stroke="#FFFFFF"
      strokeWidth={1.5}
    />
    <path
      d="M 0 -15 L 11 -10.5 L 9.5 1 C 8 8.5 0 14 0 14 Z"
      fill="#FFFFFF"
      opacity={0.14}
    />
    {label && (
      <text x={0} y={3} textAnchor="middle" fontSize="9" fontWeight="700" fill="#FFFFFF">
        {label}
      </text>
    )}
  </g>
);

export const KeyGlyph: React.FC<{ color?: string; label?: string }> = ({
  color = '#B7791F',
  label,
}) => (
  <g filter="url(#mizan-soft-shadow)">
    <circle cx={-8} cy={0} r={7} fill={color} stroke="#FFFFFF" strokeWidth={1.3} />
    <circle cx={-8} cy={0} r={2.5} fill="var(--surface)" />
    <rect x={-2} y={-2} width={18} height={4} rx={1.5} fill={color} stroke="#FFFFFF" strokeWidth={0.8} />
    <rect x={8} y={2} width={3} height={5} fill={color} />
    <rect x={13} y={2} width={3} height={4} fill={color} />
    {label && (
      <text x={2} y={-12} textAnchor="middle" fontSize="10" fontWeight="700" fill="var(--gold)">
        {label}
      </text>
    )}
  </g>
);

export const DocumentGlyph: React.FC<{ color?: string; sealed?: boolean; label?: string }> = ({
  color = '#FAF8F4',
  sealed = true,
  label,
}) => (
  <g filter="url(#mizan-soft-shadow)">
    <rect x={-13} y={-17} width={26} height={32} rx={3} fill={color} stroke="var(--iso-stroke)" strokeWidth={1.2} />
    <line x1={-8} y1={-9} x2={8} y2={-9} stroke="var(--ink-2)" strokeWidth={1.4} />
    <line x1={-8} y1={-3} x2={8} y2={-3} stroke="var(--ink-2)" strokeWidth={1.4} />
    <line x1={-8} y1={3} x2={4} y2={3} stroke="var(--ink-2)" strokeWidth={1.4} />
    {sealed && <circle cx={6} cy={9} r={4.5} fill="var(--rose)" />}
    {label && (
      <text x={0} y={26} textAnchor="middle" fontSize="10" fontWeight="600">
        {label}
      </text>
    )}
  </g>
);

export const PersonGlyph: React.FC<{ shirt?: string; label?: string }> = ({
  shirt = '#3B6E8C',
  label,
}) => (
  <g>
    <ContactShadow rx={10} ry={5} cy={5} />
    <path
      d="M -9 3 L -7 -10 C -7 -14 7 -14 7 -10 L 9 3 Z"
      fill={shirt}
      stroke="var(--iso-stroke)"
      strokeWidth={1}
    />
    <circle cx={0} cy={-18} r={6.5} fill="#D8B394" stroke="var(--iso-stroke)" strokeWidth={1} />
    {label && (
      <text x={0} y={18} textAnchor="middle" fontSize="10" fontWeight="600">
        {label}
      </text>
    )}
  </g>
);

export const FundJarGlyph: React.FC<{ fillRatio?: number; color?: string; label?: string }> = ({
  fillRatio = 0.6,
  color = '#0F766E',
  label,
}) => {
  const clamped = Math.max(0, Math.min(1, fillRatio));
  const fillH = 24 * clamped;
  return (
    <g>
      <ContactShadow rx={15} ry={7} cy={5} />
      <rect x={-14} y={-24} width={28} height={28} rx={7} fill="var(--surface-2)" stroke="var(--iso-stroke)" strokeWidth={1.2} />
      {clamped > 0 && (
        <rect
          x={-13}
          y={3 - fillH}
          width={26}
          height={fillH}
          rx={5}
          fill={color}
          opacity={0.75}
        />
      )}
      <rect x={-10} y={-27} width={20} height={4} rx={2} fill="var(--ink-2)" opacity={0.4} />
      {label && (
        <text x={0} y={18} textAnchor="middle" fontSize="10" fontWeight="600">
          {label}
        </text>
      )}
    </g>
  );
};

export const TreeGlyph: React.FC<{ canopyColor?: string; scale?: number }> = ({
  canopyColor = '#2F7D4F',
  scale = 1,
}) => (
  <g transform={`scale(${scale})`}>
    <ContactShadow rx={16} ry={8} cy={5} />
    <rect x={-3.5} y={-14} width={7} height={18} rx={2} fill="#7B563B" />
    <ellipse cx={-7} cy={-20} rx={11} ry={9} fill={shade(canopyColor, -0.1)} />
    <ellipse cx={7} cy={-20} rx={11} ry={9} fill={shade(canopyColor, -0.15)} />
    <ellipse cx={0} cy={-26} rx={13} ry={10} fill={canopyColor} />
  </g>
);

export const GateGlyph: React.FC<{ status?: 'open' | 'blocked' | 'warn'; label?: string }> = ({
  status = 'open',
  label,
}) => {
  const color =
    status === 'open' ? 'var(--ok)' : status === 'blocked' ? 'var(--rose)' : 'var(--gold)';
  return (
    <g>
      <ContactShadow rx={18} ry={7} cy={5} />
      <rect x={-18} y={-32} width={5} height={36} rx={1.5} fill="var(--ink-2)" />
      <rect x={13} y={-32} width={5} height={36} rx={1.5} fill="var(--ink-2)" />
      <rect x={-20} y={-36} width={40} height={7} rx={2} fill={color} />
      <circle cx={0} cy={-16} r={7} fill={color} stroke="#FFFFFF" strokeWidth={1.2} />
      {label && (
        <text x={0} y={18} textAnchor="middle" fontSize="10" fontWeight="600">
          {label}
        </text>
      )}
    </g>
  );
};

export const FogCloudGlyph: React.FC<{ density?: number; label?: string }> = ({
  density = 0.7,
  label,
}) => (
  <g opacity={Math.max(0.15, Math.min(0.95, density))}>
    <ellipse cx={-12} cy={0} rx={18} ry={11} fill="var(--surface-2)" stroke="var(--ink-2)" strokeWidth={1} strokeDasharray="3 2" />
    <ellipse cx={12} cy={2} rx={17} ry={10} fill="var(--surface-2)" stroke="var(--ink-2)" strokeWidth={1} strokeDasharray="3 2" />
    <ellipse cx={0} cy={-7} rx={20} ry={12} fill="var(--surface-2)" stroke="var(--ink-2)" strokeWidth={1} />
    <ellipse cx={0} cy={-4} rx={22} ry={12} fill="url(#hatch-fog)" />
    {label && (
      <text x={0} y={20} textAnchor="middle" fontSize="10" fontWeight="600" fill="var(--ink-2)">
        {label}
      </text>
    )}
  </g>
);
