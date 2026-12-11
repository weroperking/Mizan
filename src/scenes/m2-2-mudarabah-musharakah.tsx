import React, { useEffect } from 'react';
import type { SceneProps } from '../types/types';
import { ActorGroup } from '../engine/ActorPool';
import { useSceneStrings } from '../i18n/scenes';
import { CoinStackGlyph, IsoPlatform, PersonGlyph, WheatSackGlyph } from './shared/glyphs';

// Metaphor: Shared terraced field — Mudarabah (capital + labor) vs Musharakah (shared capital + work).

export const M2_2_PartnershipScene: React.FC<SceneProps> = ({
  step,
  interaction,
  onCamera,
}) => {
  const s = useSceneStrings('m2_2');

  useEffect(() => {
    onCamera({ x: -275, y: -165, w: 550, h: 330 });
  }, [onCamera]);

  const focus = step.focus ?? [];
  const kind = String(interaction.kind ?? 'mudarabah');
  const ratio = Number(interaction.ratio ?? 60);
  const outcome = Number(interaction.outcome ?? 25);

  const isMusharakah = kind === 'musharakah';
  const pnl = Math.round((100000 * outcome) / 100);
  const aShare = pnl >= 0 ? Math.round((pnl * ratio) / 100) : isMusharakah ? Math.round(pnl * 0.6) : pnl;
  const bShare = pnl >= 0 ? pnl - aShare : isMusharakah ? pnl - aShare : 0;

  const aValStr = aShare >= 0 ? `+${aShare.toLocaleString()}` : aShare.toLocaleString();
  const bValStr = pnl >= 0 ? `+${bShare.toLocaleString()}` : isMusharakah ? bShare.toLocaleString() : s.losesUnpaidLabor;

  return (
    <g>
      {/* Central Shared Field */}
      <ActorGroup id="field" x={0} y={-12} focused={focus.includes('field')} haloRadius={90}>
        <IsoPlatform
          w={4.6}
          d={2.8}
          s={32}
          topFill={outcome >= 0 ? '#DCECE1' : '#EFE2DF'}
          leftFill={outcome >= 0 ? '#C4DCCB' : '#DEC9C5'}
          rightFill={outcome >= 0 ? '#ACCBB5' : '#C9B0AC'}
          label={isMusharakah ? s.musharakahField : s.mudarabahField}
        />
        <g transform="translate(-32, -16)">
          <WheatSackGlyph label={isMusharakah ? s.seed60 : s.seed100} />
        </g>
        {isMusharakah ? (
          <g transform="translate(36, -16)">
            <WheatSackGlyph color="#A78B51" label={s.seed40} />
          </g>
        ) : (
          <g transform="translate(36, -12)">
            <rect x={-34} y={-14} width={68} height={22} rx={6} fill="var(--surface)" stroke="var(--accent)" />
            <text x={0} y={1} textAnchor="middle" fontSize="9.5" fontWeight="700" fill="var(--accent)">
              {s.management}
            </text>
          </g>
        )}
      </ActorGroup>

      {/* Partner A */}
      <ActorGroup id="partner-a" x={-188} y={-20} focused={focus.includes('partner-a')} haloRadius={44}>
        <IsoPlatform w={2.0} d={2.0} s={26} label={s.partnerA} />
        <g transform="translate(0, -14)">
          <PersonGlyph shirt="#0F766E" />
        </g>
        <g transform="translate(0, -58)">
          <CoinStackGlyph count={isMusharakah ? 4 : 6} label={isMusharakah ? s.k60 : s.k100} />
        </g>
      </ActorGroup>

      {/* Partner B */}
      <ActorGroup id="partner-b" x={188} y={-20} focused={focus.includes('partner-b')} haloRadius={44}>
        <IsoPlatform w={2.0} d={2.0} s={26} label={s.partnerB} />
        <g transform="translate(0, -14)">
          <PersonGlyph shirt="#B7791F" />
        </g>
        {isMusharakah ? (
          <g transform="translate(0, -58)">
            <CoinStackGlyph count={3} label={s.k40} />
          </g>
        ) : (
          <g transform="translate(0, -54)">
            <rect x={-42} y={-10} width={84} height={20} rx={6} fill="var(--gold-soft)" stroke="var(--gold)" />
            <text x={0} y={3.5} textAnchor="middle" fontSize="9" fontWeight="700" fill="var(--gold)">
              {s.laborSkill}
            </text>
          </g>
        )}
      </ActorGroup>

      {/* Bottom Live Profit / Loss Split Meter */}
      <ActorGroup id="harvest" x={0} y={118} focused={focus.includes('harvest')} haloRadius={75}>
        <rect x={-236} y={-28} width={472} height={60} rx={10} fill="var(--surface-2)" stroke="var(--line)" />
        <text x={-220} y={-9} fontSize="10" fontWeight="700" fill="var(--ink-2)">
          {outcome >= 0 ? s.settlementProfit(outcome) : s.settlementLoss(outcome)}
        </text>
        <text x={220} y={-9} textAnchor="end" fontSize="10" className="svg-mono" fill="var(--ink-2)">
          {s.ratioLabel(ratio, 100 - ratio)}
        </text>

        <g transform="translate(-220, 2)">
          <rect x={0} y={0} width={440} height={16} rx={5} fill="var(--line)" />
          {pnl >= 0 ? (
            <>
              <rect x={0} y={0} width={(440 * ratio) / 100} height={16} rx={5} fill="var(--accent)" />
              <rect
                x={(440 * ratio) / 100}
                y={0}
                width={(440 * (100 - ratio)) / 100}
                height={16}
                rx={5}
                fill="var(--gold)"
              />
            </>
          ) : (
            <rect
              x={0}
              y={0}
              width={isMusharakah ? 440 * 0.6 : 440}
              height={16}
              rx={5}
              fill="var(--rose)"
            />
          )}
        </g>

        <text x={-220} y={28} fontSize="9.5" fontWeight="600" fill={pnl >= 0 ? 'var(--accent)' : 'var(--rose)'}>
          {s.partnerAShare(aValStr)}
        </text>
        <text x={220} y={28} textAnchor="end" fontSize="9.5" fontWeight="600" fill={pnl >= 0 ? 'var(--gold)' : 'var(--ink-2)'}>
          {s.partnerBShare(bValStr)}
        </text>
      </ActorGroup>
    </g>
  );
};
