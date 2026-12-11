import React, { useEffect } from 'react';
import type { SceneProps } from '../types/types';
import { ActorGroup } from '../engine/ActorPool';
import {
  BankBuildingGlyph,
  ScaleGlyph,
  ShieldGlyph,
} from './shared/glyphs';
import { useSceneStrings } from '../i18n/scenes';

// Metaphor: Country spectrum dial board between Religious Law (0%), Mixed (50%), and Secular (100%)
// evaluated separately across Family, Commercial/Finance, and Criminal domains.

type CountryKey = 'malaysia' | 'saudi-arabia' | 'egypt' | 'turkey' | 'uk-finance';

const COUNTRY_POSITIONS: Record<
  CountryKey,
  { familyPos: number; financePos: number; criminalPos: number }
> = {
  malaysia: { familyPos: 28, financePos: 48, criminalPos: 82 },
  'saudi-arabia': { familyPos: 12, financePos: 32, criminalPos: 18 },
  egypt: { familyPos: 26, financePos: 65, criminalPos: 92 },
  turkey: { familyPos: 96, financePos: 74, criminalPos: 98 },
  'uk-finance': { familyPos: 94, financePos: 70, criminalPos: 99 },
};

const DialGauge: React.FC<{
  idKey: 'family' | 'finance' | 'criminal';
  title: string;
  pos: number;
  tag: string;
  religiousLabel: string;
  mixedLabel: string;
  secularLabel: string;
  dimmed?: boolean;
  icon: React.ReactNode;
}> = ({
  idKey,
  title,
  pos,
  tag,
  religiousLabel,
  mixedLabel,
  secularLabel,
  dimmed = false,
  icon,
}) => {
  const x = -72 + (144 * pos) / 100;
  return (
    <g opacity={dimmed ? 0.35 : 1}>
      <rect x={-96} y={-46} width={192} height={92} rx={10} fill="var(--surface)" stroke="var(--line)" strokeWidth={1.3} />
      <g transform="translate(-68, -22) scale(0.5)">{icon}</g>
      <text x={10} y={-20} textAnchor="middle" fontSize="10" fontWeight="700" fill="var(--ink)">
        {title}
      </text>
      {/* Spectrum track */}
      <defs>
        <linearGradient id={`grad-m62-${idKey}`} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#0F766E" />
          <stop offset="50%" stopColor="#B7791F" />
          <stop offset="100%" stopColor="#3B6E8C" />
        </linearGradient>
      </defs>
      <rect x={-72} y={2} width={144} height={8} rx={4} fill={`url(#grad-m62-${idKey})`} opacity={0.35} />
      <line x1={0} y1={-1} x2={0} y2={13} stroke="var(--ink-2)" strokeWidth={1} strokeDasharray="2 2" />
      <circle cx={x} cy={6} r={7} fill={pos < 40 ? 'var(--accent)' : pos > 75 ? '#3B6E8C' : 'var(--gold)'} stroke="#FFFFFF" strokeWidth={1.5} />
      <text x={-72} y={24} fontSize="7.8" fill="var(--accent)" fontWeight="600">
        {religiousLabel}
      </text>
      <text x={0} y={24} textAnchor="middle" fontSize="7.8" fill="var(--gold)" fontWeight="600">
        {mixedLabel}
      </text>
      <text x={72} y={24} textAnchor="end" fontSize="7.8" fill="#3B6E8C" fontWeight="600">
        {secularLabel}
      </text>
      <text x={0} y={39} textAnchor="middle" fontSize="8.2" fontWeight="600" fill="var(--ink-2)">
        {tag}
      </text>
    </g>
  );
};

export const M6_2_CountryLensScene: React.FC<SceneProps> = ({
  step,
  interaction,
  onCamera,
}) => {
  const s = useSceneStrings('m6_2');
  useEffect(() => {
    onCamera({ x: -285, y: -175, w: 570, h: 350 });
  }, [onCamera]);

  const focus = step.focus ?? [];
  const rawKey = String(interaction.country ?? 'malaysia');
  const countryKey: CountryKey =
    rawKey === 'saudi-arabia' ||
    rawKey === 'egypt' ||
    rawKey === 'turkey' ||
    rawKey === 'uk-finance'
      ? rawKey
      : 'malaysia';
  const domainFilter = String(interaction.focusDomain ?? 'all');
  const pos = COUNTRY_POSITIONS[countryKey];
  const prof = s.profiles[countryKey];

  return (
    <g>
      {/* Top Country Banner Card */}
      <ActorGroup id="map" x={0} y={-106} focused={focus.includes('map')} haloRadius={82}>
        <rect x={-246} y={-36} width={492} height={68} rx={10} fill="var(--surface)" stroke="var(--accent)" strokeWidth={1.5} />
        <text x={0} y={-8} textAnchor="middle" fontSize="14" fontWeight="700" fill="var(--ink)">
          {prof.name}
        </text>
        <text x={0} y={13} textAnchor="middle" fontSize="9.5" fill="var(--ink-2)">
          {prof.region}
        </text>
      </ActorGroup>

      {/* Three Domain Spectrum Gauges */}
      <ActorGroup id="familyDial" x={-166} y={32} focused={focus.includes('familyDial')} haloRadius={68}>
        <DialGauge
          idKey="family"
          title={s.dialFamily}
          pos={pos.familyPos}
          tag={prof.familyTag}
          religiousLabel={s.religious}
          mixedLabel={s.mixed}
          secularLabel={s.secular}
          dimmed={domainFilter === 'finance'}
          icon={<ScaleGlyph />}
        />
      </ActorGroup>

      <ActorGroup id="financeDial" x={50} y={-4} focused={focus.includes('financeDial')} haloRadius={68}>
        <DialGauge
          idKey="finance"
          title={s.dialFinance}
          pos={pos.financePos}
          tag={prof.financeTag}
          religiousLabel={s.religious}
          mixedLabel={s.mixed}
          secularLabel={s.secular}
          dimmed={domainFilter === 'family'}
          icon={<BankBuildingGlyph />}
        />
      </ActorGroup>

      <ActorGroup id="criminalDial" x={50} y={100} focused={focus.includes('criminalDial')} haloRadius={68}>
        <DialGauge
          idKey="criminal"
          title={s.dialCriminal}
          pos={pos.criminalPos}
          tag={prof.criminalTag}
          religiousLabel={s.religious}
          mixedLabel={s.mixed}
          secularLabel={s.secular}
          dimmed={domainFilter !== 'all'}
          icon={<ShieldGlyph color="#3B6E8C" />}
        />
      </ActorGroup>

      {/* Left lower legend note */}
      <g transform="translate(-166, 118)">
        <rect x={-96} y={-24} width={192} height={54} rx={8} fill="var(--surface-2)" stroke="var(--line)" />
        <text x={0} y={-4} textAnchor="middle" fontSize="8.8" fontWeight="700" fill="var(--ink)">
          {s.legendTitle}
        </text>
        <text x={0} y={12} textAnchor="middle" fontSize="8" fill="var(--ink-2)">
          {s.legendLine1}
        </text>
        <text x={0} y={23} textAnchor="middle" fontSize="8" fill="var(--ink-2)">
          {s.legendLine2}
        </text>
      </g>
    </g>
  );
};
