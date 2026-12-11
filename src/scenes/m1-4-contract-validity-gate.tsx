import React, { useEffect } from 'react';
import type { SceneProps } from '../types/types';
import { ActorGroup } from '../engine/ActorPool';
import { useSceneStrings } from '../i18n/scenes';
import { DocumentGlyph, GateGlyph, IsoPlatform } from './shared/glyphs';

// Metaphor: Four-arch security inspection corridor (Riba, Gharar, Maysir, Subject/Consent).

const PRESET_DEFECTS: Record<string, { riba: boolean; gharar: boolean; maysir: boolean; halal: boolean }> = {
  'clean-sale': { riba: false, gharar: false, maysir: false, halal: false },
  'interest-loan': { riba: true, gharar: false, maysir: false, halal: false },
  'mystery-box': { riba: false, gharar: true, maysir: false, halal: false },
  'lottery-ticket': { riba: false, gharar: true, maysir: true, halal: false },
  'late-compound': { riba: true, gharar: false, maysir: false, halal: false },
  'valid-salam': { riba: false, gharar: false, maysir: false, halal: false },
};

export const M1_4_ContractGateScene: React.FC<SceneProps> = ({
  step,
  interaction,
  onCamera,
}) => {
  const s = useSceneStrings('m1_4');

  useEffect(() => {
    onCamera({ x: -275, y: -165, w: 550, h: 330 });
  }, [onCamera]);

  const st = step.sceneState as { gate?: number };
  const activeGate = st.gate ?? 0;
  const focus = step.focus ?? [];

  const preset = String(interaction.preset ?? 'clean-sale');
  const base = PRESET_DEFECTS[preset] ?? PRESET_DEFECTS['clean-sale'];

  const failRiba = base.riba || Boolean(interaction.hasRiba);
  const failGharar = base.gharar || Boolean(interaction.hasGharar);
  const failMaysir = base.maysir || Boolean(interaction.hasMaysir);
  const failHalal = base.halal || Boolean(interaction.unlawful);

  const anyFail = failRiba || failGharar || failMaysir || failHalal;

  const gates = [
    { id: 'lamp-riba', label: s.gateRiba, x: -165, fail: failRiba },
    { id: 'lamp-gharar', label: s.gateGharar, x: -55, fail: failGharar },
    { id: 'lamp-maysir', label: s.gateMaysir, x: 55, fail: failMaysir },
    { id: 'lamp-halal', label: s.gateHalal, x: 165, fail: failHalal },
  ];

  const docX = activeGate === 0 ? -225 : gates[Math.min(3, activeGate - 1)].x;

  const failReasons = [
    failRiba && s.flagRiba,
    failGharar && s.flagGharar,
    failMaysir && s.flagMaysir,
    failHalal && s.flagHalal,
  ]
    .filter(Boolean)
    .join(' + ');

  return (
    <g>
      {/* Corridor track platform */}
      <IsoPlatform w={6.6} d={2.4} h={0.25} s={30} />

      {/* Conveyor path line */}
      <line
        x1={-225}
        y1={14}
        x2={215}
        y2={14}
        stroke="var(--line)"
        strokeWidth={8}
        strokeLinecap="round"
      />

      {/* Four security arches */}
      {gates.map((g, idx) => {
        const checked = activeGate >= idx + 1 || activeGate === 4;
        const status = !checked ? 'warn' : g.fail ? 'blocked' : 'open';
        return (
          <ActorGroup
            key={g.id}
            id={g.id}
            x={g.x}
            y={-8}
            focused={focus.includes(g.id)}
            haloRadius={36}
          >
            <GateGlyph status={status} />
            <rect
              x={-52}
              y={-64}
              width={104}
              height={22}
              rx={6}
              fill={
                !checked
                  ? 'var(--surface-2)'
                  : g.fail
                  ? 'var(--rose-soft)'
                  : 'var(--ok-soft)'
              }
              stroke={
                !checked
                  ? 'var(--line)'
                  : g.fail
                  ? 'var(--rose)'
                  : 'var(--ok)'
              }
            />
            <text
              x={0}
              y={-49}
              textAnchor="middle"
              fontSize="9"
              fontWeight="700"
              fill={
                !checked
                  ? 'var(--ink-2)'
                  : g.fail
                  ? 'var(--rose)'
                  : 'var(--ok)'
              }
            >
              {g.label}
            </text>
          </ActorGroup>
        );
      })}

      {/* Moving Contract Scroll */}
      <ActorGroup
        id="contract"
        x={docX}
        y={26}
        focused={focus.includes('contract')}
        haloRadius={28}
      >
        <DocumentGlyph sealed={anyFail} label={s.contract} />
      </ActorGroup>

      {/* Overall Screening Result Banner */}
      <g transform="translate(0, 118)">
        <rect
          x={-230}
          y={-18}
          width={460}
          height={36}
          rx={10}
          fill={anyFail ? 'var(--rose-soft)' : 'var(--ok-soft)'}
          stroke={anyFail ? 'var(--rose)' : 'var(--ok)'}
          strokeWidth={1.3}
        />
        <text
          x={0}
          y={4}
          textAnchor="middle"
          fontSize="11"
          fontWeight="700"
          fill={anyFail ? 'var(--rose)' : 'var(--ok)'}
        >
          {anyFail ? s.flaggedBanner(failReasons) : s.passedBanner}
        </text>
      </g>
    </g>
  );
};
