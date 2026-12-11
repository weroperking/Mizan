import React, { useEffect } from 'react';
import type { SceneProps } from '../types/types';
import { ActorGroup } from '../engine/ActorPool';
import { arcPath } from '../lib/iso';
import {
  CoinStackGlyph,
  FundJarGlyph,
  GateGlyph,
  PersonGlyph,
  ShieldGlyph,
} from './shared/glyphs';
import { useSceneStrings } from '../i18n/scenes';

// Metaphor: Cutaway Islamic bank building with SSB on the roof, screening gate at entrance,
// split current vs investment vaults, and year-end charity purification chute.

export const M4_3_IslamicBankScene: React.FC<SceneProps> = ({
  step,
  interaction,
  onCamera,
}) => {
  const s = useSceneStrings('m4_3');
  useEffect(() => {
    onCamera({ x: -280, y: -180, w: 560, h: 360 });
  }, [onCamera]);

  const focus = step.focus ?? [];
  const dept = String(interaction.department ?? 'ssb');
  const aaoifi = interaction.aaoifiOverlay === 'on';

  const highlight = (id: string) => dept === id || focus.includes(id);

  return (
    <g>
      {/* Main Cutaway Bank Frame */}
      <rect
        x={-135}
        y={-82}
        width={270}
        height={196}
        rx={10}
        fill="var(--surface)"
        stroke="var(--iso-stroke)"
        strokeWidth={1.6}
      />
      {/* Roof parapet */}
      <rect
        x={-144}
        y={-92}
        width={288}
        height={14}
        rx={4}
        fill="#4A5D6E"
        stroke="var(--iso-stroke)"
        strokeWidth={1.1}
      />

      {/* Top Roof: Sharia Supervisory Board (SSB) */}
      <ActorGroup id="ssb" x={0} y={-122} focused={highlight('ssb')} haloRadius={56}>
        <rect
          x={-114}
          y={-32}
          width={228}
          height={54}
          rx={8}
          fill={dept === 'ssb' ? 'var(--accent-soft)' : 'var(--surface-2)'}
          stroke={dept === 'ssb' ? 'var(--accent)' : 'var(--line)'}
          strokeWidth={dept === 'ssb' ? 1.8 : 1}
        />
        <g transform="translate(-52, 6) scale(0.75)">
          <PersonGlyph shirt="#0F766E" />
        </g>
        <g transform="translate(0, 6) scale(0.75)">
          <PersonGlyph shirt="#4A5D6E" />
        </g>
        <g transform="translate(52, 6) scale(0.75)">
          <PersonGlyph shirt="#0F766E" />
        </g>
        <text x={0} y={-15} textAnchor="middle" fontSize="9.5" fontWeight="700" fill="var(--ink)">
          {s.ssbTitle}
        </text>
      </ActorGroup>

      {/* Left Entrance: Screening Gate */}
      <ActorGroup id="gate" x={-196} y={14} focused={highlight('gate')} haloRadius={54}>
        <path
          d={arcPath({ x: 24, y: 0 }, { x: 74, y: 0 }, 10)}
          fill="none"
          stroke="var(--accent)"
          strokeWidth={2.2}
          className="mizan-flow-path"
        />
        <GateGlyph status="open" label={s.screeningGate} />
        {aaoifi && (
          <g transform="translate(0, 56)">
            <rect x={-72} y={-24} width={144} height={46} rx={7} fill="var(--gold-soft)" stroke="var(--gold)" />
            <text x={0} y={-8} textAnchor="middle" fontSize="9" fontWeight="700" fill="var(--gold)">
              {s.aaoifiTitle}
            </text>
            <text x={0} y={6} textAnchor="middle" fontSize="8.5" className="svg-mono" fill="var(--ink)">
              {s.aaoifiThresholds}
            </text>
          </g>
        )}
      </ActorGroup>

      {/* Inside Building: Two Separated Vaults */}
      <ActorGroup id="vaults" x={0} y={12} focused={highlight('deposits') || focus.includes('vaults')} haloRadius={82}>
        {/* Left Vault: Current Account (Qard) */}
        <rect
          x={-118}
          y={-66}
          width={110}
          height={158}
          rx={8}
          fill={dept === 'deposits' ? 'var(--surface-2)' : 'var(--bg)'}
          stroke={dept === 'deposits' ? 'var(--accent)' : 'var(--line)'}
          strokeWidth={dept === 'deposits' ? 1.8 : 1}
        />
        <text x={-63} y={-44} textAnchor="middle" fontSize="9.5" fontWeight="700" fill="var(--ink)">
          {s.currentVault}
        </text>
        <text x={-63} y={-30} textAnchor="middle" fontSize="8.5" fill="var(--ink-2)">
          {s.qardZero}
        </text>
        <g transform="translate(-63, 24)">
          <ShieldGlyph color="#3B6E8C" label="100%" />
        </g>
        <text x={-63} y={66} textAnchor="middle" fontSize="8.5" fontWeight="600" fill="var(--ink-2)">
          {s.principalGuaranteed}
        </text>

        {/* Right Vault: Mudarabah Investment Pool */}
        <rect
          x={8}
          y={-66}
          width={110}
          height={158}
          rx={8}
          fill={dept === 'deposits' ? 'var(--accent-soft)' : 'var(--bg)'}
          stroke={dept === 'deposits' ? 'var(--accent)' : 'var(--line)'}
          strokeWidth={dept === 'deposits' ? 1.8 : 1}
        />
        <text x={63} y={-44} textAnchor="middle" fontSize="9.5" fontWeight="700" fill="var(--ink)">
          {s.investmentVault}
        </text>
        <text x={63} y={-30} textAnchor="middle" fontSize="8.5" fill="var(--ink-2)">
          {s.mudarabahPool}
        </text>
        <g transform="translate(63, 22)">
          <CoinStackGlyph count={4} color="#0F766E" />
        </g>
        <text x={63} y={66} textAnchor="middle" fontSize="8.5" fontWeight="600" fill="var(--accent)">
          {s.profitSharedAtRisk}
        </text>
      </ActorGroup>

      {/* Right Exterior: Year-End Audit & Purification Chute */}
      <ActorGroup id="purification" x={198} y={36} focused={highlight('audit') || focus.includes('purification')} haloRadius={54}>
        <path
          d={arcPath({ x: -72, y: -22 }, { x: -20, y: 0 }, 16)}
          fill="none"
          stroke="var(--rose)"
          strokeWidth={2.2}
          strokeDasharray="4 4"
          className="mizan-flow-path"
        />
        <FundJarGlyph fillRatio={0.42} color="#B4474B" label={s.charityPurification} />
        <text x={0} y={-44} textAnchor="middle" fontSize="9" fontWeight="700" fill="var(--rose)">
          {s.nonCompliantProfit}
        </text>
        {aaoifi && (
          <text x={0} y={40} textAnchor="middle" fontSize="8.5" fill="var(--gold)" fontWeight="600">
            {s.exPostAudit}
          </text>
        )}
      </ActorGroup>
    </g>
  );
};
