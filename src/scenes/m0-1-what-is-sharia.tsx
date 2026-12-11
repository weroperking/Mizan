import React, { useEffect } from 'react';
import type { SceneProps } from '../types/types';
import { ActorGroup } from '../engine/ActorPool';
import { useSceneStrings } from '../i18n/scenes';
import { IsoPlatform, LedgerBookGlyph } from './shared/glyphs';

// Metaphor: Living tree beside a watering pool — Quran & Sunnah roots, Usul trunk, 5 school branches.
// Toggling "codified" overlays structured Ottoman Majalla / state code ledgers alongside the organic limbs.

const BRANCH_COORDS = [
  { id: 'hanafi', x: -135, y: -92, cx: -65, cy: -52, color: '#0F766E' },
  { id: 'maliki', x: -72, y: -128, cx: -32, cy: -74, color: '#2F7D4F' },
  { id: 'shafii', x: 0, y: -140, cx: 0, cy: -84, color: '#3B6E8C' },
  { id: 'hanbali', x: 75, y: -124, cx: 34, cy: -72, color: '#B7791F' },
  { id: 'jafari', x: 138, y: -88, cx: 68, cy: -50, color: '#7D5A82' },
] as const;

export const M0_1_WhatIsShariaScene: React.FC<SceneProps> = ({
  step,
  interaction,
  onCamera,
}) => {
  const s = useSceneStrings('m0_1');

  useEffect(() => {
    onCamera({ x: -275, y: -185, w: 550, h: 350 });
  }, [onCamera]);

  const focus = step.focus ?? [];
  const selectedBranch = String(interaction.branch ?? 'all');
  const isCodified = interaction.mode === 'codified';

  return (
    <g>
      {/* Ground platform & watering stream */}
      <ActorGroup id="pool" x={0} y={88} focused={focus.includes('pool')} haloRadius={80}>
        <IsoPlatform w={6.2} d={3.2} h={0.28} s={30} />
        {/* Watering channel */}
        <path
          d="M -210 18 Q -90 42 0 18 T 210 10"
          fill="none"
          stroke="var(--accent)"
          strokeWidth={14}
          strokeLinecap="round"
          opacity={0.25}
        />
        <path
          d="M -210 18 Q -90 42 0 18 T 210 10"
          fill="none"
          stroke="var(--accent)"
          strokeWidth={2}
          strokeDasharray="6 6"
          className="mizan-flow-path"
        />
        <text x={-148} y={48} fontSize="10.5" fontWeight="600" fill="var(--accent)">
          {s.shariaPath}
        </text>
      </ActorGroup>

      {/* Roots: Quran & Sunnah */}
      <ActorGroup id="roots" x={0} y={56} focused={focus.includes('roots')} haloRadius={70}>
        <path d="M 0 -4 C -28 10 -65 18 -95 28" fill="none" stroke="#7B563B" strokeWidth={5} strokeLinecap="round" />
        <path d="M 0 -4 C 28 10 65 18 95 28" fill="none" stroke="#7B563B" strokeWidth={5} strokeLinecap="round" />
        <path d="M 0 -4 C -10 16 -24 26 -35 34" fill="none" stroke="#7B563B" strokeWidth={3.5} strokeLinecap="round" />
        <path d="M 0 -4 C 10 16 24 26 35 34" fill="none" stroke="#7B563B" strokeWidth={3.5} strokeLinecap="round" />

        <g transform="translate(-85, 36)">
          <rect x={-42} y={-11} width={84} height={22} rx={6} fill="var(--surface)" stroke="var(--accent)" strokeWidth={1.2} />
          <text x={0} y={4} textAnchor="middle" fontSize="10.5" fontWeight="700" fill="var(--accent)">
            {s.quran}
          </text>
        </g>
        <g transform="translate(85, 36)">
          <rect x={-42} y={-11} width={84} height={22} rx={6} fill="var(--surface)" stroke="var(--accent)" strokeWidth={1.2} />
          <text x={0} y={4} textAnchor="middle" fontSize="10.5" fontWeight="700" fill="var(--accent)">
            {s.sunnah}
          </text>
        </g>
      </ActorGroup>

      {/* Trunk: Usul al-Fiqh */}
      <ActorGroup id="trunk" x={0} y={24} focused={focus.includes('trunk')} haloRadius={44}>
        <path
          d="M -12 32 C -10 8 -9 -22 -14 -48 L 14 -48 C 9 -22 10 8 12 32 Z"
          fill="#7B563B"
          stroke="var(--iso-stroke)"
          strokeWidth={1}
        />
        <rect x={-56} y={-18} width={112} height={22} rx={6} fill="var(--surface)" stroke="var(--line)" strokeWidth={1} />
        <text x={0} y={-3} textAnchor="middle" fontSize="10" fontWeight="600">
          {s.usul}
        </text>
      </ActorGroup>

      {/* Five School Branches */}
      <ActorGroup id="branches" x={0} y={-24} focused={focus.includes('branches')} haloRadius={95}>
        {BRANCH_COORDS.map((b) => {
          const isSelected = selectedBranch === 'all' || selectedBranch === b.id;
          const opacity = isSelected ? 1 : 0.28;
          return (
            <g key={b.id} opacity={opacity} style={{ transition: 'opacity 250ms ease' }}>
              <path
                d={`M 0 0 Q ${b.cx} ${b.cy} ${b.x} ${b.y}`}
                fill="none"
                stroke="#7B563B"
                strokeWidth={selectedBranch === b.id ? 6 : 4.5}
                strokeLinecap="round"
              />
              <ellipse
                cx={b.x}
                cy={b.y}
                rx={38}
                ry={22}
                fill={b.color}
                opacity={selectedBranch === b.id ? 0.94 : 0.78}
                stroke="#FFFFFF"
                strokeWidth={selectedBranch === b.id ? 2 : 0.8}
              />
              <text
                x={b.x}
                y={b.y + 4}
                textAnchor="middle"
                fontSize="10"
                fontWeight="700"
                fill="#FFFFFF"
              >
                {s.branches[b.id]}
              </text>
            </g>
          );
        })}
      </ActorGroup>

      {/* Modern state codifications overlay when mode === 'codified' */}
      <ActorGroup
        id="code"
        x={182}
        y={56}
        visible={isCodified || focus.includes('code')}
        focused={focus.includes('code')}
        haloRadius={46}
      >
        <g transform="translate(0, -10)">
          <LedgerBookGlyph color="#4A5D6E" />
        </g>
        <rect
          x={-76}
          y={20}
          width={152}
          height={34}
          rx={7}
          fill="var(--surface)"
          stroke={isCodified ? 'var(--accent)' : 'var(--line)'}
          strokeWidth={1.2}
        />
        <text x={0} y={35} textAnchor="middle" fontSize="9.5" fontWeight="700" fill="var(--accent)">
          {s.codifications}
        </text>
        <text x={0} y={48} textAnchor="middle" fontSize="8.5" fill="var(--ink-2)">
          {s.majallaNote}
        </text>
      </ActorGroup>
    </g>
  );
};
