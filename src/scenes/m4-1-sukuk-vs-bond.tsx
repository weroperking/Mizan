import React, { useEffect } from 'react';
import type { SceneProps } from '../types/types';
import { ActorGroup } from '../engine/ActorPool';
import { useSceneStrings } from '../i18n/scenes';
import { arcPath } from '../lib/iso';
import {
  CivicBuildingGlyph,
  CoinStackGlyph,
  DocumentGlyph,
  IsoPlatform,
  ShieldGlyph,
} from './shared/glyphs';

// Metaphor: An undivided pie slice of ownership in a real asset vs an IOU slip.

export const M4_1_SukukVsBondScene: React.FC<SceneProps> = ({
  step,
  interaction,
  onCamera,
}) => {
  const s = useSceneStrings('m4_1');

  useEffect(() => {
    onCamera({ x: -280, y: -175, w: 560, h: 350 });
  }, [onCamera]);

  const focus = step.focus ?? [];
  const instrument = String(interaction.instrument ?? 'sukuk-backed');
  const cashFlowDrop = Number(interaction.cashFlowDrop ?? 20);
  const assetPerf = 100 - cashFlowDrop;
  const isBond = instrument === 'bond';
  const isAssetBased = instrument === 'sukuk-based';
  const investorPayoff = isBond ? 100 : isAssetBased ? 96 : assetPerf;

  const kindLabel = isBond
    ? s.kindLabels.bond
    : isAssetBased
    ? s.kindLabels.assetBased
    : s.kindLabels.assetBacked;

  return (
    <g>
      {/* Left: Underlying Real Asset */}
      <ActorGroup id="asset" x={-180} y={-10} focused={focus.includes('asset')} haloRadius={64}>
        <IsoPlatform w={2.6} d={2.6} s={29} label={s.realAsset} />
        <g transform="translate(0, -14)">
          <CivicBuildingGlyph color={isBond ? '#6D7682' : '#0F766E'} kind="school" />
        </g>
        <g transform="translate(0, 68)">
          <rect x={-54} y={0} width={108} height={14} rx={4} fill="var(--surface-2)" stroke="var(--line)" />
          <rect
            x={-52}
            y={2}
            width={Math.max(8, (104 * assetPerf) / 100)}
            height={10}
            rx={3}
            fill={cashFlowDrop >= 30 ? 'var(--rose)' : 'var(--accent)'}
          />
          <text x={0} y={28} textAnchor="middle" fontSize="10" fontWeight="700" className="svg-mono">
            {s.cashFlow(assetPerf)}
          </text>
        </g>
      </ActorGroup>

      {/* Center: SPV Trust vs Debt Issuer */}
      <ActorGroup id="spv" x={0} y={-22} focused={focus.includes('spv')} haloRadius={62}>
        <path
          d={arcPath({ x: -135, y: 12 }, { x: -45, y: 0 }, 24)}
          fill="none"
          stroke={isBond ? 'var(--ink-2)' : 'var(--accent)'}
          strokeWidth={2}
          strokeDasharray={isBond ? '4 4' : undefined}
          className={isBond ? '' : 'mizan-flow-path'}
        />
        <path
          d={arcPath({ x: 45, y: 0 }, { x: 135, y: 12 }, 24)}
          fill="none"
          stroke={isBond ? 'var(--rose)' : 'var(--gold)'}
          strokeWidth={2.2}
          className="mizan-flow-path"
        />

        <IsoPlatform w={2.3} d={2.3} s={26} />

        {isBond ? (
          <g transform="translate(0, -18)">
            <DocumentGlyph color="#FBF3F2" sealed label={s.iouBond} />
            <text x={0} y={-26} textAnchor="middle" fontSize="9.5" fontWeight="700" fill="var(--rose)">
              {s.pureLoanClaim}
            </text>
          </g>
        ) : (
          <g transform="translate(0, -16)">
            <ellipse cx={0} cy={4} rx={30} ry={16} fill="#D5D0C3" stroke="var(--iso-stroke)" strokeWidth={1} />
            <ellipse cx={0} cy={-2} rx={30} ry={16} fill="#ECE7DC" stroke="var(--iso-stroke)" strokeWidth={1} />
            <path
              d="M 4 -2 L 32 -6 A 30 16 0 0 1 18 12 Z"
              fill={isAssetBased ? 'var(--gold)' : 'var(--accent)'}
              stroke="#FFFFFF"
              strokeWidth={1.2}
              transform="translate(4, -5)"
            />
            <g transform="translate(-20, -24) scale(0.68)">
              <ShieldGlyph color={isAssetBased ? '#B7791F' : '#0F766E'} label={s.spv} />
            </g>
            <text x={0} y={32} textAnchor="middle" fontSize="9" fontWeight="700" fill="var(--ink)">
              {isAssetBased ? s.assetBasedLabel : s.assetBackedLabel}
            </text>
          </g>
        )}
      </ActorGroup>

      {/* Right: Investors */}
      <ActorGroup id="holders" x={180} y={-10} focused={focus.includes('holders')} haloRadius={58}>
        <IsoPlatform
          w={2.4}
          d={2.4}
          s={28}
          label={isBond ? s.bondholders : s.sukukHolders}
        />
        <g transform="translate(-14, -12)">
          <CoinStackGlyph count={isBond ? 6 : Math.max(2, Math.round((assetPerf / 100) * 6))} color={isBond ? '#B4474B' : '#0F766E'} />
        </g>
        <g transform="translate(18, -8) scale(0.85)">
          <DocumentGlyph sealed={isBond} color="#FAF8F4" />
        </g>
      </ActorGroup>

      {/* Bottom Comparison Strip: Risk Absorption Readout */}
      <ActorGroup id="market" x={0} y={102} focused={focus.includes('market')} haloRadius={82}>
        <rect
          x={-196}
          y={-28}
          width={392}
          height={64}
          rx={10}
          fill="var(--surface)"
          stroke={isAssetBased ? 'var(--gold)' : 'var(--line)'}
          strokeWidth={1.4}
        />
        <text x={-180} y={-7} fontSize="10" fontWeight="700" fill="var(--ink)">
          {s.payoffImpactTitle(kindLabel)}
        </text>
        <text x={-180} y={11} fontSize="9" fill="var(--ink-2)">
          {isBond ? s.descBond : isAssetBased ? s.descAssetBased : s.descAssetBacked}
        </text>
        <text
          x={180}
          y={24}
          textAnchor="end"
          fontSize="11"
          fontWeight="700"
          className="svg-mono"
          fill={isBond ? 'var(--rose)' : isAssetBased ? 'var(--gold)' : 'var(--accent)'}
        >
          {s.payoffPct(investorPayoff)}
        </text>
      </ActorGroup>
    </g>
  );
};
