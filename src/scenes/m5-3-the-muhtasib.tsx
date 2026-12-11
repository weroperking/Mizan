import React, { useEffect } from 'react';
import type { SceneProps } from '../types/types';
import { ActorGroup } from '../engine/ActorPool';
import { arcPath } from '../lib/iso';
import {
  FundJarGlyph,
  HouseGlyph,
  LedgerBookGlyph,
  ScaleGlyph,
  ShieldGlyph,
  ShopGlyph,
  WheatSackGlyph,
} from './shared/glyphs';
import { useSceneStrings } from '../i18n/scenes';

// Metaphor: Bustling bazaar street patrolled by a Muhtasib with calibrated scales vs Qadi & Mazalim courts.

const STALL_LAYOUT: ReadonlyArray<{
  id: 'short-weight' | 'hoarding' | 'adulteration' | 'unsafe-building';
  x: number;
  y: number;
}> = [
  { id: 'short-weight', x: -165, y: -56 },
  { id: 'hoarding', x: -55, y: -74 },
  { id: 'adulteration', x: 55, y: -74 },
  { id: 'unsafe-building', x: 165, y: -56 },
];

export const M5_3_MuhtasibScene: React.FC<SceneProps> = ({
  step,
  interaction,
  onCamera,
}) => {
  const s = useSceneStrings('m5_3');
  useEffect(() => {
    onCamera({ x: -280, y: -175, w: 560, h: 350 });
  }, [onCamera]);

  const focus = step.focus ?? [];
  const complaint = String(interaction.complaint ?? 'short-weight');
  const isQadi = interaction.forum === 'qadi';

  return (
    <g>
      {/* Cobblestone Bazaar Lane */}
      <polygon
        points="-255,34 0,-36 255,34 0,104"
        fill="var(--surface-2)"
        stroke="var(--iso-stroke)"
        strokeWidth={1.2}
      />

      {/* Top Row: Four Bazaar Stalls */}
      <ActorGroup id="bazaar" x={0} y={-20} focused={focus.includes('bazaar')} haloRadius={110}>
        {STALL_LAYOUT.map((st) => {
          const active = complaint === st.id;
          return (
            <g key={st.id} transform={`translate(${st.x}, ${st.y})`}>
              <rect
                x={-48}
                y={-34}
                width={96}
                height={68}
                rx={8}
                fill={active ? 'var(--rose-soft)' : 'var(--surface)'}
                stroke={active ? 'var(--rose)' : 'var(--line)'}
                strokeWidth={active ? 1.9 : 1}
              />
              <g transform="translate(0, -4) scale(0.68)">
                {st.id === 'short-weight' && <ShopGlyph color="#C87D55" awning="#B4474B" />}
                {st.id === 'hoarding' && <WheatSackGlyph color="#C9A86A" />}
                {st.id === 'adulteration' && <FundJarGlyph fillRatio={0.68} color="#3B6E8C" />}
                {st.id === 'unsafe-building' && <HouseGlyph color="#D8CFC0" roofColor="#8B5A3C" />}
              </g>
              <text x={0} y={26} textAnchor="middle" fontSize="9" fontWeight={active ? '700' : '600'} fill={active ? 'var(--rose)' : 'var(--ink)'}>
                {s.stalls[st.id]}
              </text>
              {active && (
                <circle cx={38} cy={-24} r={6} fill="var(--rose)" />
              )}
            </g>
          );
        })}
      </ActorGroup>

      {/* Center Street: Patrolling Muhtasib & Brass Scale */}
      <ActorGroup id="muhtasib" x={0} y={40} focused={focus.includes('muhtasib') || !isQadi} haloRadius={56}>
        {/* Connection arc from active offending stall to Muhtasib */}
        <path
          d={arcPath(
            {
              x: complaint === 'short-weight' ? -165 : complaint === 'hoarding' ? -55 : complaint === 'adulteration' ? 55 : 165,
              y: complaint === 'short-weight' || complaint === 'unsafe-building' ? -44 : -60,
            },
            { x: isQadi ? -155 : 0, y: isQadi ? 44 : -14 },
            18
          )}
          fill="none"
          stroke={isQadi ? 'var(--ink-2)' : 'var(--accent)'}
          strokeWidth={2.2}
          className="mizan-flow-path"
        />

        <ellipse cx={0} cy={14} rx={48} ry={22} fill="var(--surface)" stroke={!isQadi ? 'var(--accent)' : 'var(--line)'} strokeWidth={1.6} />
        <g transform="translate(0, 0) scale(1.1)">
          <ScaleGlyph tilt={complaint === 'short-weight' && !isQadi ? 0 : complaint === 'short-weight' ? -10 : 0} />
        </g>
        <text x={0} y={38} textAnchor="middle" fontSize="9.5" fontWeight="700" fill="var(--ink)">
          {s.muhtasibTitle}
        </text>
        <text x={0} y={51} textAnchor="middle" fontSize="8.5" fill="var(--accent)">
          {isQadi ? s.refersClaim : s.immediateCheck}
        </text>
      </ActorGroup>

      {/* Bottom Left: Qadi Court */}
      <ActorGroup id="qadi" x={-165} y={84} focused={focus.includes('qadi') || isQadi} haloRadius={50}>
        <rect
          x={-76}
          y={-22}
          width={152}
          height={54}
          rx={8}
          fill={isQadi ? 'var(--accent-soft)' : 'var(--surface)'}
          stroke={isQadi ? 'var(--accent)' : 'var(--line)'}
          strokeWidth={isQadi ? 1.8 : 1}
        />
        <g transform="translate(-46, 4) scale(0.62)">
          <LedgerBookGlyph color="#3B6E8C" />
        </g>
        <text x={14} y={0} textAnchor="middle" fontSize="9.5" fontWeight="700" fill="var(--ink)">
          {s.qadiCourt}
        </text>
        <text x={14} y={14} textAnchor="middle" fontSize="8.2" fill="var(--ink-2)">
          {s.qadiSub}
        </text>
      </ActorGroup>

      {/* Bottom Right: Mazalim Court */}
      <ActorGroup id="mazalim" x={165} y={84} focused={focus.includes('mazalim')} haloRadius={50}>
        <rect
          x={-76}
          y={-22}
          width={152}
          height={54}
          rx={8}
          fill="var(--surface)"
          stroke="var(--line)"
        />
        <g transform="translate(-48, 4) scale(0.7)">
          <ShieldGlyph color="#B7791F" />
        </g>
        <text x={14} y={0} textAnchor="middle" fontSize="9.5" fontWeight="700" fill="var(--ink)">
          {s.mazalimCourt}
        </text>
        <text x={14} y={14} textAnchor="middle" fontSize="8.2" fill="var(--ink-2)">
          {s.mazalimSub}
        </text>
      </ActorGroup>
    </g>
  );
};
