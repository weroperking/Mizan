import React, { useEffect } from 'react';
import type { SceneProps } from '../types/types';
import { ActorGroup } from '../engine/ActorPool';
import { useSceneStrings } from '../i18n/scenes';
import { HouseGlyph } from './shared/glyphs';

// Metaphor: Five concentric protective rings around a household: Din, Nafs, Aql, Nasl, Mal.

const RING_COORDS = [
  { id: 'mal' as const, actorId: 'ring-mal', rx: 220, ry: 122, color: '#B7791F' },
  { id: 'nasl' as const, actorId: 'ring-nasl', rx: 178, ry: 98, color: '#7D5A82' },
  { id: 'aql' as const, actorId: 'ring-aql', rx: 138, ry: 76, color: '#3B6E8C' },
  { id: 'nafs' as const, actorId: 'ring-nafs', rx: 98, ry: 54, color: '#2F7D4F' },
  { id: 'din' as const, actorId: 'ring-din', rx: 60, ry: 33, color: '#0F766E' },
];

const EXPECTED: Record<string, string> = {
  'ban-riba': 'mal',
  'nikah-contract': 'nasl',
  'ban-intoxicants': 'aql',
  'emergency-food': 'nafs',
};

export const M0_3_MaqasidScene: React.FC<SceneProps> = ({
  step,
  interaction,
  onCamera,
}) => {
  const s = useSceneStrings('m0_3');

  useEffect(() => {
    onCamera({ x: -270, y: -165, w: 540, h: 330 });
  }, [onCamera]);

  const st = step.sceneState as { ring?: string };
  const focus = step.focus ?? [];
  const tier = String(interaction.tier ?? 'daruriyyat') as keyof typeof s.tierLabels;
  const assign = (interaction.assign ?? {}) as Record<string, string>;

  const ringStroke = tier === 'daruriyyat' ? 3.2 : tier === 'hajiyyat' ? 2.2 : 1.5;
  const ringDash = tier === 'tahsiniyyat' ? '5 4' : undefined;
  const tierLabel = s.tierLabels[tier] ?? s.tierLabels.daruriyyat;

  return (
    <g>
      {/* Tier header pill */}
      <g transform="translate(0, -142)">
        <rect x={-142} y={-13} width={284} height={24} rx={8} fill="var(--surface-2)" stroke="var(--line)" />
        <text x={0} y={3} textAnchor="middle" fontSize="10" fontWeight="700" fill="var(--accent)">
          {s.priorityTier(tierLabel)}
        </text>
      </g>

      {/* Concentric isometric rings */}
      {RING_COORDS.map((r, idx) => {
        const isActive = st.ring === 'all' || st.ring === r.id || focus.includes(r.actorId);
        const angle = (-Math.PI / 2) + idx * 0.62;
        const lx = Math.cos(angle) * r.rx;
        const ly = Math.sin(angle) * r.ry + 12;

        return (
          <ActorGroup
            key={r.id}
            id={r.actorId}
            x={0}
            y={12}
            focused={focus.includes(r.actorId)}
            haloRadius={r.rx * 0.45}
          >
            <ellipse
              cx={0}
              cy={0}
              rx={r.rx}
              ry={r.ry}
              fill={r.color}
              fillOpacity={isActive ? 0.08 : 0.02}
              stroke={r.color}
              strokeWidth={isActive ? ringStroke : 1.2}
              strokeDasharray={ringDash}
            />
            <g transform={`translate(${lx.toFixed(1)}, ${(ly - 12).toFixed(1)})`}>
              <rect
                x={-48}
                y={-9}
                width={96}
                height={18}
                rx={5}
                fill="var(--surface)"
                stroke={r.color}
                strokeWidth={1}
              />
              <text x={0} y={3.5} textAnchor="middle" fontSize="9" fontWeight="700" fill={r.color}>
                {s.rings[r.id]}
              </text>
            </g>
          </ActorGroup>
        );
      })}

      {/* Central Household */}
      <ActorGroup id="household" x={0} y={8} focused={focus.includes('household')} haloRadius={36}>
        <HouseGlyph />
      </ActorGroup>

      {/* Placed Law Cards shown directly on the rings they were dragged to */}
      {Object.entries(assign).map(([cardId, targetRingId], idx) => {
        const ring = RING_COORDS.find((r) => r.id === targetRingId);
        if (!ring) return null;
        const isMatch = EXPECTED[cardId] === targetRingId;
        const angle = Math.PI * 0.68 + idx * 0.45;
        const cx = Math.cos(angle) * (ring.rx - 14);
        const cy = 12 + Math.sin(angle) * (ring.ry - 8);
        const cardLabel = s.cards[cardId as keyof typeof s.cards] ?? cardId;

        return (
          <g key={cardId} transform={`translate(${cx.toFixed(1)}, ${cy.toFixed(1)})`}>
            <rect
              x={-42}
              y={-11}
              width={84}
              height={22}
              rx={6}
              fill={isMatch ? 'var(--ok-soft)' : 'var(--gold-soft)'}
              stroke={isMatch ? 'var(--ok)' : 'var(--gold)'}
              strokeWidth={1.3}
            />
            <text
              x={0}
              y={3.5}
              textAnchor="middle"
              fontSize="9"
              fontWeight="700"
              fill={isMatch ? 'var(--ok)' : 'var(--gold)'}
            >
              {cardLabel}
            </text>
          </g>
        );
      })}
    </g>
  );
};
