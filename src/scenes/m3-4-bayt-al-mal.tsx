import React, { useEffect } from 'react';
import type { SceneProps } from '../types/types';
import { ActorGroup } from '../engine/ActorPool';
import { useSceneStrings } from '../i18n/scenes';
import { arcPath } from '../lib/iso';
import {
  BankBuildingGlyph,
  CivicBuildingGlyph,
  CoinStackGlyph,
  IsoPlatform,
  LedgerBookGlyph,
} from './shared/glyphs';

// Metaphor: Treasury hall with 4 labeled intake channels separated from spending wings.

const CHANNEL_COORDS = [
  { id: 'zakat' as const, y: -74, color: '#0F766E' },
  { id: 'kharaj' as const, y: -24, color: '#B7791F' },
  { id: 'ushr' as const, y: 26, color: '#3B6E8C' },
  { id: 'jizya' as const, y: 76, color: '#7D5A82' },
];

export const M3_4_BaytAlMalScene: React.FC<SceneProps> = ({
  step,
  interaction,
  onCamera,
}) => {
  const s = useSceneStrings('m3_4');

  useEffect(() => {
    onCamera({ x: -280, y: -170, w: 560, h: 340 });
  }, [onCamera]);

  const focus = step.focus ?? [];
  const activeChannel = String(interaction.channel ?? 'zakat');
  const isModern = interaction.viewMode === 'modern';

  const wings = [
    { key: 'poorDebtors' as const, y: -62, color: '#0F766E', kind: 'school' as const },
    { key: 'judgesSchools' as const, y: 4, color: '#3B6E8C', kind: 'school' as const },
    { key: 'publicWorks' as const, y: 70, color: '#B7791F', kind: 'hospital' as const },
  ];

  return (
    <g>
      {/* Left: Four Intake Channels */}
      <ActorGroup id="inflows" x={-178} y={0} focused={focus.includes('inflows')} haloRadius={85}>
        {CHANNEL_COORDS.map((ch) => {
          const isSel = activeChannel === ch.id;
          return (
            <g key={ch.id} transform={`translate(0, ${ch.y})`}>
              <path
                d={arcPath({ x: 46, y: 0 }, { x: 138, y: -ch.y }, 10)}
                fill="none"
                stroke={isModern ? 'var(--ink-2)' : ch.color}
                strokeWidth={isSel ? 2.4 : 1.4}
                className="mizan-flow-path"
              />
              <rect
                x={-72}
                y={-16}
                width={122}
                height={32}
                rx={7}
                fill={isSel ? 'var(--accent-soft)' : 'var(--surface)'}
                stroke={isSel ? ch.color : 'var(--line)'}
                strokeWidth={isSel ? 1.8 : 1}
              />
              <g transform="translate(-52, 4) scale(0.65)">
                <CoinStackGlyph count={3} color={ch.color} />
              </g>
              <text x={-30} y={4} fontSize="9.5" fontWeight={isSel ? '700' : '600'} fill="var(--ink)">
                {s.channels[ch.id]}
              </text>
            </g>
          );
        })}
      </ActorGroup>

      {/* Center: Bayt al-Mal Treasury Hall */}
      <ActorGroup id="hall" x={0} y={-6} focused={focus.includes('hall')} haloRadius={58}>
        <IsoPlatform
          w={2.8}
          d={2.8}
          s={30}
          label={isModern ? s.modernBudget : s.earmarkedPockets}
        />
        <g transform="translate(0, -16)">
          <BankBuildingGlyph color="#4A5D6E" />
        </g>

        <ActorGroup id="ledger" x={0} y={64} focused={focus.includes('ledger')} haloRadius={36}>
          <g transform="scale(0.85)">
            <LedgerBookGlyph />
          </g>
          <text x={0} y={34} textAnchor="middle" fontSize="9.5" fontWeight="600" fill="var(--ink-2)">
            {s.jaridaLedger}
          </text>
        </ActorGroup>
      </ActorGroup>

      {/* Right: Public Spending Wings */}
      <ActorGroup id="outflows" x={178} y={0} focused={focus.includes('outflows')} haloRadius={85}>
        {wings.map((wing, idx) => (
          <g key={wing.key} transform={`translate(0, ${wing.y})`}>
            <path
              d={arcPath({ x: -135, y: -wing.y }, { x: -45, y: 0 }, 10)}
              fill="none"
              stroke={idx === 0 && !isModern ? 'var(--accent)' : 'var(--gold)'}
              strokeWidth={1.8}
              className="mizan-flow-path"
            />
            <g transform="translate(0, -4) scale(0.68)">
              <CivicBuildingGlyph color={wing.color} kind={wing.kind} />
            </g>
            <rect x={-70} y={14} width={140} height={20} rx={5} fill="var(--surface)" stroke="var(--line)" />
            <text x={0} y={27} textAnchor="middle" fontSize="8.8" fontWeight="600">
              {s.wings[wing.key]}
            </text>
          </g>
        ))}
      </ActorGroup>
    </g>
  );
};
