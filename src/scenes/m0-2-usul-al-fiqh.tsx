import React, { useEffect } from 'react';
import type { SceneProps } from '../types/types';
import { ActorGroup } from '../engine/ActorPool';
import { useSceneStrings } from '../i18n/scenes';
import { boxFaces, iso } from '../lib/iso';
import { DocumentGlyph, ScaleGlyph } from './shared/glyphs';

// Metaphor: Four-stage vertical sieve tower (Quran -> Sunnah -> Ijma -> Qiyas) + school side tools.

const TIER_META = [
  { id: 'sieve-quran', key: 'quran' as const, y: -96, color: '#0F766E' },
  { id: 'sieve-sunnah', key: 'sunnah' as const, y: -44, color: '#2C6E7F' },
  { id: 'sieve-ijma', key: 'ijma' as const, y: 8, color: '#3B6E8C' },
  { id: 'sieve-qiyas', key: 'qiyas' as const, y: 60, color: '#B7791F' },
];

export const M0_2_UsulAlFiqhScene: React.FC<SceneProps> = ({
  step,
  interaction,
  onCamera,
}) => {
  const s = useSceneStrings('m0_2');

  useEffect(() => {
    onCamera({ x: -275, y: -175, w: 550, h: 350 });
  }, [onCamera]);

  const st = step.sceneState as { tier?: number };
  const tier = st.tier ?? 0;
  const focus = step.focus ?? [];
  const schoolKey = (String(interaction.school ?? 'hanafi') as 'hanafi' | 'maliki' | 'shafii' | 'hanbali');
  const schoolData = s.schools[schoolKey] ?? s.schools.hanafi;
  const questionKey = String(interaction.question ?? 'wallet') as keyof typeof s.questions;

  const tokenY =
    tier === 0 ? -136 : tier <= 4 ? TIER_META[tier - 1].y - 12 : 112;
  const tokenX = tier === 5 ? 118 : -60;

  const towerFrame = boxFaces(-1.2, -1.2, 0, 2.4, 2.4, 0.22, 22);
  const pLeft = iso(-1.1, 1.1, 0, 22);

  return (
    <g>
      {/* Vertical filter frame rails */}
      <g transform="translate(-60, 0)">
        <line x1={-66} y1={-114} x2={-66} y2={92} stroke="var(--line)" strokeWidth={4} strokeLinecap="round" />
        <line x1={66} y1={-114} x2={66} y2={92} stroke="var(--line)" strokeWidth={4} strokeLinecap="round" />

        {/* Funnel mouth at top */}
        <polygon
          points="-80,-126 80,-126 58,-108 -58,-108"
          fill="var(--surface-2)"
          stroke="var(--iso-stroke)"
          strokeWidth={1.2}
        />

        {/* Base pedestal */}
        <g transform={`translate(0, 102)`}>
          <polygon points={towerFrame.left} fill="var(--iso-platform-left)" stroke="var(--iso-stroke)" />
          <polygon points={towerFrame.right} fill="var(--iso-platform-right)" stroke="var(--iso-stroke)" />
          <polygon points={towerFrame.top} fill="var(--iso-platform-top)" stroke="var(--iso-stroke)" />
          <text x={pLeft.x + 20} y={24} textAnchor="middle" fontSize="10" fontWeight="600" fill="var(--ink-2)">
            {s.juristMethod}
          </text>
        </g>
      </g>

      {/* Four Sieve Plates */}
      {TIER_META.map((t, idx) => {
        const active = tier === idx + 1 || focus.includes(t.id);
        const passed = tier > idx + 1;
        return (
          <ActorGroup
            key={t.id}
            id={t.id}
            x={-60}
            y={t.y}
            focused={active}
            haloRadius={56}
          >
            <polygon
              points="-64,0 0,-18 64,0 0,18"
              fill={active ? 'var(--accent-soft)' : passed ? 'var(--surface-2)' : 'var(--surface)'}
              stroke={active ? t.color : 'var(--iso-stroke)'}
              strokeWidth={active ? 2 : 1.1}
            />
            <line x1={-36} y1={-4} x2={36} y2={4} stroke={t.color} strokeWidth={0.9} opacity={0.45} />
            <line x1={-36} y1={4} x2={36} y2={-4} stroke={t.color} strokeWidth={0.9} opacity={0.45} />
            <text
              x={-84}
              y={4}
              textAnchor="end"
              fontSize="10"
              fontWeight={active ? '700' : '600'}
              fill={active ? t.color : 'var(--ink)'}
            >
              {s.tiers[t.key]}
            </text>
          </ActorGroup>
        );
      })}

      {/* Legal Question Token moving through the sieve */}
      <ActorGroup id="question" x={tokenX} y={tokenY} focused={focus.includes('question')} haloRadius={32}>
        <DocumentGlyph sealed={false} />
        <rect x={-56} y={-34} width={112} height={18} rx={5} fill="var(--surface)" stroke="var(--accent)" strokeWidth={1} />
        <text x={0} y={-22} textAnchor="middle" fontSize="9.5" fontWeight="700" fill="var(--accent)">
          {s.questions[questionKey] ?? s.questions.fallback}
        </text>
      </ActorGroup>

      {/* School-specific secondary tools panel */}
      <ActorGroup id="tools" x={148} y={6} focused={focus.includes('tools')} haloRadius={64}>
        <rect
          x={-94}
          y={-90}
          width={188}
          height={180}
          rx={12}
          fill="var(--surface-2)"
          stroke={focus.includes('tools') ? 'var(--accent)' : 'var(--line)'}
          strokeWidth={1.3}
        />
        <text x={0} y={-68} textAnchor="middle" fontSize="10" fontWeight="700" fill="var(--ink-2)">
          {s.schoolLensTitle}
        </text>
        <text x={0} y={-50} textAnchor="middle" fontSize="13" fontWeight="700" fill="var(--accent)" className="svg-serif">
          {schoolData.name}
        </text>

        <g transform="translate(0, -4)">
          <ScaleGlyph tilt={schoolKey === 'hanafi' ? -6 : schoolKey === 'maliki' ? 6 : 0} />
        </g>

        {schoolData.tools.map((tool, i) => (
          <g key={tool} transform={`translate(0, ${38 + i * 28})`}>
            <rect
              x={-80}
              y={-11}
              width={160}
              height={22}
              rx={6}
              fill="var(--surface)"
              stroke="var(--line)"
            />
            <text x={0} y={3} textAnchor="middle" fontSize="9.5" fontWeight="600">
              {tool}
            </text>
          </g>
        ))}
      </ActorGroup>
    </g>
  );
};
