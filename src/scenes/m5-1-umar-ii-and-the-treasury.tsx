import React, { useEffect } from 'react';
import type { SceneProps } from '../types/types';
import { ActorGroup } from '../engine/ActorPool';
import { arcPath } from '../lib/iso';
import {
  BankBuildingGlyph,
  CoinStackGlyph,
  PersonGlyph,
  WheatSackGlyph,
} from './shared/glyphs';
import { useSceneStrings } from '../i18n/scenes';

// Metaphor: Umayyad province map (717-720 CE) showing treasury restitution, tax repeal, and surplus redirection.

export const M5_1_UmarIIScene: React.FC<SceneProps> = ({
  step,
  interaction,
  onCamera,
}) => {
  const s = useSceneStrings('m5_1');
  useEffect(() => {
    onCamera({ x: -280, y: -175, w: 560, h: 350 });
  }, [onCamera]);

  const focus = step.focus ?? [];
  const year = Number(interaction.year ?? 719);
  const showCaveats = interaction.viewPerspective === 'caveats';

  const phase =
    year === 717
      ? s.yearLabels.y717
      : year === 718
      ? s.yearLabels.y718
      : year === 719
      ? s.yearLabels.y719
      : s.yearLabels.y720;

  return (
    <g>
      {/* Isometric Regional Map Base Slab */}
      <polygon
        points="-250,10 0,-112 250,10 0,132"
        fill="var(--surface-2)"
        stroke="var(--iso-stroke)"
        strokeWidth={1.3}
      />
      {/* Sea coastline tint on western Mediterranean edge */}
      <path
        d="M -220 -2 C -150 -48 -70 -62 -10 -44 C -55 -20 -110 22 -180 42 Z"
        fill="#3B6E8C"
        opacity={0.14}
      />

      {/* Year Banner */}
      <g transform="translate(0, -138)">
        <rect x={-136} y={-16} width={272} height={32} rx={8} fill="var(--surface)" stroke="var(--accent)" strokeWidth={1.4} />
        <text x={0} y={4} textAnchor="middle" fontSize="11" fontWeight="700" className="svg-mono" fill="var(--ink)">
          {s.yearHeading(year, phase)}
        </text>
      </g>

      {/* Left: Provinces (North Africa & Iraq) */}
      <ActorGroup id="provinces" x={-146} y={6} focused={focus.includes('provinces')} haloRadius={58}>
        <ellipse cx={0} cy={12} rx={44} ry={22} fill="var(--surface)" stroke="var(--line)" />
        <g transform="translate(-14, -8) scale(0.75)">
          <CoinStackGlyph count={year >= 719 ? 5 : 2} color="#0F766E" />
        </g>
        <g transform="translate(18, -6) scale(0.75)">
          <PersonGlyph shirt="#4A5D6E" />
        </g>
        <text x={0} y={42} textAnchor="middle" fontSize="9.5" fontWeight="700" fill="var(--ink)">
          {s.provinces}
        </text>
        <text x={0} y={55} textAnchor="middle" fontSize="8.5" fill={year >= 718 ? 'var(--ok)' : 'var(--rose)'}>
          {year >= 718 ? s.taxesHalted : s.irregularTaxes}
        </text>
      </ActorGroup>

      {/* Center: Damascus Bayt al-Mal */}
      <ActorGroup id="palace" x={-8} y={-34} focused={focus.includes('palace')} haloRadius={56}>
        <path
          d={arcPath({ x: -96, y: 34 }, { x: -24, y: 12 }, 18)}
          fill="none"
          stroke={year >= 718 ? 'var(--accent)' : 'var(--gold)'}
          strokeWidth={2}
          className="mizan-flow-path"
        />
        <g transform="scale(0.85)">
          <BankBuildingGlyph color="#4A5D6E" />
        </g>
        <text x={0} y={38} textAnchor="middle" fontSize="9.5" fontWeight="700" fill="var(--ink)">
          {s.damascusTreasury}
        </text>
        <text x={0} y={51} textAnchor="middle" fontSize="8.5" fill="var(--accent)">
          {year === 717 ? s.seizedReturned : s.palaceCut}
        </text>
      </ActorGroup>

      {/* Bottom Center/Right: Social Relief Channels (719-720) */}
      <ActorGroup id="relief" x={66} y={56} focused={focus.includes('relief')} haloRadius={60} dimmed={year < 719}>
        <path
          d={arcPath({ x: -168, y: -42 }, { x: -42, y: -8 }, 20)}
          fill="none"
          stroke="var(--ok)"
          strokeWidth={year >= 719 ? 2.4 : 1.2}
          className={year >= 719 ? 'mizan-flow-path' : ''}
        />
        <rect x={-86} y={-22} width={172} height={48} rx={8} fill="var(--surface)" stroke={year >= 719 ? 'var(--ok)' : 'var(--line)'} strokeWidth={1.4} />
        <text x={0} y={-4} textAnchor="middle" fontSize="9.5" fontWeight="700" fill="var(--ink)">
          {s.zakatSurplusUses}
        </text>
        <text x={0} y={11} textAnchor="middle" fontSize="8.5" fill="var(--ink-2)">
          {s.surplusItems}
        </text>
      </ActorGroup>

      {/* Far Right: Mountain Peaks (Chronicled Tradition) */}
      <ActorGroup id="mountains" x={174} y={-22} focused={focus.includes('mountains')} haloRadius={56} dimmed={year !== 720 && !focus.includes('mountains')}>
        {/* Stylized isometric mountain range */}
        <polygon points="-44,18 -14,-32 16,18" fill="#9E9788" stroke="var(--iso-stroke)" strokeWidth={1} />
        <polygon points="-12,22 22,-42 52,22" fill="#827B6D" stroke="var(--iso-stroke)" strokeWidth={1} />
        <polygon points="14,-28 22,-42 30,-28 22,-23" fill="#FAF8F4" />
        <g transform="translate(2, 4) scale(0.7)">
          <WheatSackGlyph />
        </g>
        <rect x={-70} y={24} width={140} height={28} rx={6} fill="var(--gold-soft)" stroke="var(--gold)" />
        <text x={0} y={36} textAnchor="middle" fontSize="8.5" fontWeight="700" fill="var(--gold)">
          {s.mountainStory}
        </text>
        <text x={0} y={47} textAnchor="middle" fontSize="8" fill="var(--ink-2)">
          {s.chronicledAnecdote}
        </text>
      </ActorGroup>

      {/* Caveat Strip if toggled */}
      {showCaveats && (
        <g transform="translate(0, 128)">
          <rect x={-250} y={-16} width={500} height={30} rx={7} fill="var(--gold-soft)" stroke="var(--gold)" />
          <text x={0} y={3} textAnchor="middle" fontSize="8.8" fontWeight="600" fill="var(--ink)">
            {s.historiographyNote}
          </text>
        </g>
      )}
    </g>
  );
};
