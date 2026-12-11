import React, { useEffect } from 'react';
import type { SceneProps } from '../types/types';
import { ActorGroup } from '../engine/ActorPool';
import { useSceneStrings } from '../i18n/scenes';
import { boxFaces } from '../lib/iso';
import { DocumentGlyph, FogCloudGlyph, GateGlyph, IsoPlatform } from './shared/glyphs';

// Metaphor: Sealed crates under isometric uncertainty fog + validity inspection gate.

export const M1_2_GhararScene: React.FC<SceneProps> = ({
  step,
  interaction,
  onCamera,
}) => {
  const s = useSceneStrings('m1_2');

  useEffect(() => {
    onCamera({ x: -270, y: -165, w: 540, h: 330 });
  }, [onCamera]);

  const focus = step.focus ?? [];
  const contract = String(interaction.contract ?? 'fish') as keyof typeof s.contractValues;
  const unknown = String(interaction.unknown ?? 'subject') as keyof typeof s.unknownValues;

  let verdict: 'valid' | 'tolerated' | 'defective' = 'defective';
  let fogDensity = 0.85;

  if (contract === 'rental') {
    verdict = unknown === 'none' || unknown === 'subject' ? 'tolerated' : 'defective';
    fogDensity = verdict === 'tolerated' ? 0.28 : 0.78;
  } else if (contract === 'salam') {
    verdict = unknown === 'none' ? 'valid' : 'defective';
    fogDensity = verdict === 'valid' ? 0.1 : 0.82;
  } else if (contract === 'car') {
    verdict = unknown === 'none' ? 'valid' : 'defective';
    fogDensity = verdict === 'valid' ? 0.08 : 0.78;
  } else {
    verdict = 'defective';
    fogDensity = 0.92;
  }

  const gateStatus = verdict === 'valid' ? 'open' : verdict === 'tolerated' ? 'warn' : 'blocked';
  const verdictLabel =
    verdict === 'valid'
      ? s.verdictValid
      : verdict === 'tolerated'
      ? s.verdictTolerated
      : s.verdictDefective;

  const crate = boxFaces(-0.75, -0.75, 0, 1.5, 1.5, 1.2, 26);

  return (
    <g>
      {/* Dock platform */}
      <IsoPlatform w={6.2} d={2.8} h={0.28} s={30} />

      {/* Specification Sheet */}
      <ActorGroup id="spec" x={-160} y={-20} focused={focus.includes('spec')} haloRadius={40}>
        <DocumentGlyph sealed={verdict === 'defective'} label={s.contractSpec} />
        <g transform="translate(0, 42)">
          <rect x={-64} y={-10} width={128} height={38} rx={6} fill="var(--surface)" stroke="var(--line)" />
          <text x={0} y={4} textAnchor="middle" fontSize="9" fontWeight="600">
            {s.unknownLabel(s.unknownValues[unknown] ?? String(unknown))}
          </text>
          <text x={0} y={18} textAnchor="middle" fontSize="9" fill="var(--ink-2)">
            {s.caseLabel(s.contractValues[contract] ?? String(contract))}
          </text>
        </g>
      </ActorGroup>

      {/* Sealed Crate + Hatched Fog */}
      <ActorGroup id="crate" x={-10} y={-6} focused={focus.includes('crate')} haloRadius={52}>
        <polygon points={crate.left} fill="#B89362" stroke="var(--iso-stroke)" strokeWidth={1} />
        <polygon points={crate.right} fill="#9C7A4D" stroke="var(--iso-stroke)" strokeWidth={1} />
        <polygon points={crate.top} fill="#CFA977" stroke="var(--iso-stroke)" strokeWidth={1} />
        {verdict === 'defective' && <polygon points={crate.top} fill="url(#hatch-restricted)" />}
        <text x={0} y={-22} textAnchor="middle" fontSize="14" fontWeight="700" fill="#FFFFFF">
          {verdict === 'valid' ? '✓' : '?'}
        </text>
      </ActorGroup>

      {/* Drifting Uncertainty Fog */}
      <ActorGroup id="fog" x={-10} y={-42} focused={focus.includes('fog')} haloRadius={56}>
        <FogCloudGlyph
          density={fogDensity}
          label={fogDensity > 0.6 ? s.heavyFog : s.lightClear}
        />
      </ActorGroup>

      {/* Inspection Gate */}
      <ActorGroup id="gate" x={152} y={-10} focused={focus.includes('gate')} haloRadius={50}>
        <GateGlyph status={gateStatus} />
        <rect
          x={-96}
          y={24}
          width={192}
          height={24}
          rx={7}
          fill={
            verdict === 'valid'
              ? 'var(--ok-soft)'
              : verdict === 'tolerated'
              ? 'var(--gold-soft)'
              : 'var(--rose-soft)'
          }
          stroke={
            verdict === 'valid'
              ? 'var(--ok)'
              : verdict === 'tolerated'
              ? 'var(--gold)'
              : 'var(--rose)'
          }
        />
        <text
          x={0}
          y={40}
          textAnchor="middle"
          fontSize="9"
          fontWeight="700"
          fill={
            verdict === 'valid'
              ? 'var(--ok)'
              : verdict === 'tolerated'
              ? 'var(--gold)'
              : 'var(--rose)'
          }
        >
          {verdictLabel}
        </text>
      </ActorGroup>
    </g>
  );
};
