import React, { useEffect } from 'react';
import type { SceneProps } from '../types/types';
import { ActorGroup } from '../engine/ActorPool';
import { useSceneStrings } from '../i18n/scenes';
import { arcPath } from '../lib/iso';
import {
  BankBuildingGlyph,
  CarGlyph,
  IsoPlatform,
  KeyGlyph,
  PersonGlyph,
  ShieldGlyph,
} from './shared/glyphs';

// Metaphor: Ownership key anchored on Owner while car use transfers to Lessee; maintenance shield splits structural vs misuse.

export const M2_3_IjaraScene: React.FC<SceneProps> = ({
  step,
  interaction,
  onCamera,
}) => {
  const s = useSceneStrings('m2_3');

  useEffect(() => {
    onCamera({ x: -275, y: -165, w: 550, h: 330 });
  }, [onCamera]);

  const st = step.sceneState as { transferred?: boolean };
  const focus = step.focus ?? [];
  const mode = String(interaction.mode ?? 'plain');
  const damageType = String(interaction.damageType ?? 'structural');

  const keyTransferred = mode === 'iqtina' && Boolean(st.transferred);
  const keyX = keyTransferred ? 168 : -168;
  const isDamaged = damageType !== 'none';

  return (
    <g>
      {/* Owner Platform */}
      <ActorGroup id="owner" x={-170} y={-8} focused={focus.includes('owner')} haloRadius={52}>
        <IsoPlatform w={2.4} d={2.4} s={30} label={s.ownerLessor} />
        <g transform="translate(0, -14)">
          <BankBuildingGlyph color="#0F766E" />
        </g>
      </ActorGroup>

      {/* Lessee Platform */}
      <ActorGroup id="lessee" x={170} y={-8} focused={focus.includes('lessee')} haloRadius={50}>
        <IsoPlatform w={2.4} d={2.4} s={30} label={s.userLessee} />
        <g transform="translate(0, -14)">
          <PersonGlyph shirt="#3B6E8C" />
        </g>
      </ActorGroup>

      {/* Rent flow arc from Lessee to Owner */}
      <path
        d={arcPath({ x: 140, y: 12 }, { x: -140, y: 12 }, -38)}
        fill="none"
        stroke="var(--gold)"
        strokeWidth={2.2}
        className="mizan-flow-path"
        markerEnd="url(#arrow-gold)"
      />
      <rect x={-58} y={38} width={116} height={20} rx={6} fill="var(--gold-soft)" stroke="var(--gold)" />
      <text x={0} y={51.5} textAnchor="middle" fontSize="9.5" fontWeight="700" fill="var(--gold)">
        {s.monthlyRent}
      </text>

      {/* Leased Asset in center use bay */}
      <ActorGroup id="asset" x={0} y={-18} focused={focus.includes('asset')} haloRadius={44}>
        <IsoPlatform w={2.2} d={1.8} s={28} label={s.leasedAsset} />
        <g transform="translate(0, -14)">
          <CarGlyph damaged={isDamaged} />
        </g>
      </ActorGroup>

      {/* Ownership Deed Key */}
      <ActorGroup id="deed" x={keyX} y={-78} focused={focus.includes('deed')} haloRadius={32}>
        <KeyGlyph label={keyTransferred ? s.transferredTitle : s.titleStaysOwner} />
      </ActorGroup>

      {/* Maintenance Responsibility Shield */}
      <ActorGroup id="shield" x={0} y={118} focused={focus.includes('shield')} haloRadius={70}>
        <rect x={-236} y={-26} width={472} height={54} rx={10} fill="var(--surface-2)" stroke="var(--line)" />
        <g transform="translate(-202, 0) scale(0.85)">
          <ShieldGlyph color={damageType === 'misuse' ? '#B7791F' : '#0F766E'} />
        </g>
        <text x={-168} y={-6} fontSize="10" fontWeight="700" fill="var(--ink-2)">
          {s.ruleTitle}
        </text>
        <text x={-168} y={12} fontSize="10" fontWeight="600" fill="var(--ink)">
          {damageType === 'structural'
            ? s.ruleStructural
            : damageType === 'misuse'
            ? s.ruleMisuse
            : s.ruleNormal}
        </text>
      </ActorGroup>
    </g>
  );
};
