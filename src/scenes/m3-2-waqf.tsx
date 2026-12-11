import React, { useEffect } from 'react';
import type { SceneProps } from '../types/types';
import { ActorGroup } from '../engine/ActorPool';
import { useSceneStrings } from '../i18n/scenes';
import { arcPath } from '../lib/iso';
import { CivicBuildingGlyph, IsoPlatform, TreeGlyph } from './shared/glyphs';

// Metaphor: Locked endowment orchard whose trees stay preserved while fruit yield feeds school + hospital over 100 years.

export const M3_2_WaqfScene: React.FC<SceneProps> = ({
  step,
  interaction,
  onCamera,
}) => {
  const s = useSceneStrings('m3_2');

  useEffect(() => {
    onCamera({ x: -275, y: -170, w: 550, h: 340 });
  }, [onCamera]);

  const focus = step.focus ?? [];
  const years = Number(interaction.years ?? 40);
  const model = String(interaction.model ?? 'waqf');
  const isWaqf = model === 'waqf';

  const cumulative = isWaqf ? Math.round(100000 * 0.05 * years) : 100000;
  const maxY = 500000;

  return (
    <g>
      {/* Orchard Principal */}
      <ActorGroup id="orchard" x={-145} y={-20} focused={focus.includes('orchard')} haloRadius={64}>
        <IsoPlatform
          w={3.0}
          d={2.6}
          s={30}
          topFill={isWaqf ? '#DCECE1' : '#EFE2DF'}
          leftFill={isWaqf ? '#C4DCCB' : '#DEC9C5'}
          rightFill={isWaqf ? '#ACCBB5' : '#C9B0AC'}
          label={isWaqf ? s.preservedPrincipal : s.depletedPrincipal}
        />
        {isWaqf ? (
          <>
            <g transform="translate(-22, -16)">
              <TreeGlyph scale={0.9} />
            </g>
            <g transform="translate(20, -14)">
              <TreeGlyph scale={0.85} />
            </g>
            <g transform="translate(0, -24)">
              <TreeGlyph scale={1.05} />
            </g>
          </>
        ) : (
          <text x={0} y={-22} textAnchor="middle" fontSize="10.5" fontWeight="700" fill="var(--rose)">
            {s.spentYear1}
          </text>
        )}
      </ActorGroup>

      {/* Beneficiary School */}
      <ActorGroup id="school" x={155} y={-78} focused={focus.includes('school')} haloRadius={44}>
        <IsoPlatform w={2.1} d={1.8} s={24} label={s.school} />
        <g transform="translate(0, -14)">
          <CivicBuildingGlyph kind="school" />
        </g>
      </ActorGroup>

      {/* Beneficiary Hospital */}
      <ActorGroup id="hospital" x={155} y={14} focused={focus.includes('hospital')} haloRadius={44}>
        <IsoPlatform w={2.1} d={1.8} s={24} label={s.hospital} />
        <g transform="translate(0, -14)">
          <CivicBuildingGlyph kind="hospital" color="#3B6E8C" />
        </g>
      </ActorGroup>

      {/* Yield flow arcs */}
      <path
        d={arcPath({ x: -95, y: -32 }, { x: 115, y: -74 }, 22)}
        fill="none"
        stroke={isWaqf ? 'var(--ok)' : 'var(--line)'}
        strokeWidth={isWaqf ? 2 : 1.2}
        className={isWaqf ? 'mizan-flow-path' : undefined}
        markerEnd={isWaqf ? 'url(#arrow-accent)' : undefined}
      />
      <path
        d={arcPath({ x: -95, y: -16 }, { x: 115, y: 16 }, 18)}
        fill="none"
        stroke={isWaqf ? 'var(--ok)' : 'var(--line)'}
        strokeWidth={isWaqf ? 2 : 1.2}
        className={isWaqf ? 'mizan-flow-path' : undefined}
        markerEnd={isWaqf ? 'url(#arrow-accent)' : undefined}
      />

      {/* 100-year cumulative benefit chart */}
      <ActorGroup id="chart" x={0} y={118} focused={focus.includes('chart')} haloRadius={75}>
        <rect x={-238} y={-28} width={476} height={60} rx={10} fill="var(--surface-2)" stroke="var(--line)" />
        <text x={-222} y={-10} fontSize="9.5" fontWeight="700" fill="var(--ink-2)">
          {s.cumulativeAtYear(years)}
        </text>
        <text x={222} y={-10} textAnchor="end" fontSize="11" fontWeight="700" className="svg-mono" fill={isWaqf ? 'var(--ok)' : 'var(--gold)'}>
          ${cumulative.toLocaleString()}
        </text>

        <g transform="translate(-222, 2)">
          <rect x={0} y={0} width={444} height={14} rx={5} fill="var(--line)" />
          <rect
            x={0}
            y={0}
            width={Math.min(444, (444 * cumulative) / maxY)}
            height={14}
            rx={5}
            fill={isWaqf ? 'var(--ok)' : 'var(--gold)'}
          />
        </g>
        <text x={-222} y={27} fontSize="8.8" fill="var(--ink-2)">
          {isWaqf ? s.waqfCompounds : s.oneTimeCapped}
        </text>
      </ActorGroup>
    </g>
  );
};
