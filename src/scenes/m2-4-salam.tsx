import React, { useEffect } from 'react';
import type { SceneProps } from '../types/types';
import { ActorGroup } from '../engine/ActorPool';
import { useSceneStrings } from '../i18n/scenes';
import { arcPath } from '../lib/iso';
import {
  BankBuildingGlyph,
  CoinStackGlyph,
  FogCloudGlyph,
  IsoPlatform,
  PersonGlyph,
  ShopGlyph,
  WheatSackGlyph,
} from './shared/glyphs';

// Metaphor: Seasonal farmer timeline (Planting -> Growing -> Harvest Warehouse).

export const M2_4_SalamScene: React.FC<SceneProps> = ({
  step,
  interaction,
  onCamera,
}) => {
  const s = useSceneStrings('m2_4');

  useEffect(() => {
    onCamera({ x: -275, y: -165, w: 550, h: 330 });
  }, [onCamera]);

  const st = step.sceneState as { phase?: string };
  const focus = step.focus ?? [];
  const tons = Number(interaction.tons ?? 10);
  const price = Number(interaction.price ?? 300);
  const vague = Boolean(interaction.vagueSpec);
  const totalPay = tons * price;

  const phase = st.phase ?? 'planting';
  const showCashFlow = phase !== 'planting';
  const showHarvest = phase === 'harvest' || phase === 'parallel';

  return (
    <g>
      {/* Seasonal timeline track */}
      <ActorGroup id="timeline" x={0} y={88} focused={focus.includes('timeline')} haloRadius={90}>
        <line x1={-195} y1={0} x2={195} y2={0} stroke="var(--line)" strokeWidth={6} strokeLinecap="round" />
        <circle cx={-180} cy={0} r={7} fill="var(--accent)" />
        <circle cx={0} cy={0} r={6} fill="var(--ok)" />
        <circle cx={180} cy={0} r={7} fill={vague ? 'var(--rose)' : 'var(--gold)'} />
        <text x={-180} y={20} textAnchor="middle" fontSize="9.5" fontWeight="600">
          {s.t0Planting}
        </text>
        <text x={0} y={20} textAnchor="middle" fontSize="9.5" fill="var(--ink-2)">
          {s.growingSeason}
        </text>
        <text x={180} y={20} textAnchor="middle" fontSize="9.5" fontWeight="600">
          {s.t1Harvest}
        </text>
      </ActorGroup>

      {/* Buyer / Financier at T0 */}
      <ActorGroup id="buyer" x={-175} y={-28} focused={focus.includes('buyer')} haloRadius={48}>
        <IsoPlatform w={2.2} d={2.2} s={28} label={s.buyer} />
        <g transform="translate(0, -14)">
          <BankBuildingGlyph color="#3B6E8C" />
        </g>
        <g transform="translate(0, -64)">
          <CoinStackGlyph count={Math.min(7, Math.max(2, Math.round(totalPay / 2000)))} label={`${totalPay.toLocaleString()}`} />
        </g>
      </ActorGroup>

      {/* Farmer in center planting zone */}
      <ActorGroup id="farmer" x={0} y={-10} focused={focus.includes('farmer')} haloRadius={46}>
        <IsoPlatform w={2.4} d={2.2} s={28} topFill="#E2EFE6" leftFill="#C8DFD0" rightFill="#AFCBB8" label={s.farmer} />
        <g transform="translate(0, -14)">
          <PersonGlyph shirt="#2F7D4F" />
        </g>
      </ActorGroup>

      {/* Upfront Cash Flow arc */}
      {showCashFlow && (
        <path
          d={arcPath({ x: -135, y: -28 }, { x: -35, y: -18 }, 34)}
          fill="none"
          stroke="var(--gold)"
          strokeWidth={2.2}
          className="mizan-flow-path"
          markerEnd="url(#arrow-gold)"
        />
      )}

      {/* Warehouse at T1 */}
      <ActorGroup id="warehouse" x={175} y={-28} focused={focus.includes('warehouse')} haloRadius={52}>
        <IsoPlatform
          w={2.4}
          d={2.2}
          s={28}
          hatched={vague}
          label={vague ? s.vagueSpec : s.grade1Wheat(tons)}
        />
        <g transform="translate(0, -14)">
          <ShopGlyph color="#9B7A54" awning={vague ? '#B4474B' : '#0F766E'} />
        </g>
        {showHarvest && !vague && (
          <g transform="translate(-14, -56)">
            <WheatSackGlyph label={s.tonsShort(tons)} />
          </g>
        )}
        {vague && (
          <g transform="translate(0, -56)">
            <FogCloudGlyph density={0.88} label={s.invalidUndefined} />
          </g>
        )}
      </ActorGroup>

      {/* Harvest flow arc */}
      {showHarvest && (
        <path
          d={arcPath({ x: 35, y: -18 }, { x: 135, y: -28 }, 34)}
          fill="none"
          stroke={vague ? 'var(--rose)' : 'var(--ok)'}
          strokeWidth={2.2}
          className="mizan-flow-path"
          markerEnd={vague ? 'url(#arrow-rose)' : 'url(#arrow-accent)'}
        />
      )}

      {/* Spec banner */}
      <g transform="translate(0, -130)">
        <rect
          x={-195}
          y={-15}
          width={390}
          height={28}
          rx={8}
          fill={vague ? 'var(--rose-soft)' : 'var(--ok-soft)'}
          stroke={vague ? 'var(--rose)' : 'var(--ok)'}
        />
        <text
          x={0}
          y={3}
          textAnchor="middle"
          fontSize="9.5"
          fontWeight="700"
          fill={vague ? 'var(--rose)' : 'var(--ok)'}
        >
          {vague ? s.defectiveBanner : s.specifiedBanner(tons, totalPay.toLocaleString())}
        </text>
      </g>
    </g>
  );
};
