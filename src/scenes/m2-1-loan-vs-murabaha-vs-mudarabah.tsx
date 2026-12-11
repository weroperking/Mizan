import React, { useEffect } from 'react';
import type { SceneProps } from '../types/types';
import { ActorGroup } from '../engine/ActorPool';
import { useSceneStrings } from '../i18n/scenes';
import { arcPath } from '../lib/iso';
import {
  BankBuildingGlyph,
  CarGlyph,
  CoinStackGlyph,
  IsoPlatform,
  KeyGlyph,
  PersonGlyph,
  ShopGlyph,
} from './shared/glyphs';

// Metaphor: Three-station isometric street (Bank, Buyer, Seller) where coins flow along curved paths,
// an ownership key moves with title, and a live risk meter reflects step + slider + damage state.

const POS = {
  bank: { x: -175, y: -12 },
  buyer: { x: 0, y: 46 },
  seller: { x: 175, y: -12 },
  goodsOnSeller: { x: 175, y: -48 },
  goodsOnBank: { x: -175, y: -48 },
  goodsOnBuyer: { x: 28, y: 20 },
};

export const M2_1_LoanMurabahaMudarabahScene: React.FC<SceneProps> = ({
  step,
  interaction,
  scenario = 'loan',
  onCamera,
}) => {
  const s = useSceneStrings('m2_1');

  useEffect(() => {
    onCamera({ x: -290, y: -175, w: 580, h: 350 });
  }, [onCamera]);

  const st = step.sceneState as {
    coins?: string;
    key?: string;
    risk?: { bank: number; buyer: number; seller: number };
    compare?: boolean;
  };

  const focus = step.focus ?? [];
  const isDamaged = Boolean(interaction.damage);
  const rate = Number(interaction.rate ?? 8);
  const markup = Number(interaction.markup ?? 10);
  const outcome = Number(interaction.outcome ?? 20);

  let coinPos = { x: POS.bank.x + 34, y: POS.bank.y + 8 };
  let coinCount = 4;
  let coinLabel = s.kVal(100);
  let flowArc: { from: { x: number; y: number }; to: { x: number; y: number }; color: string } | null = null;

  if (st.coins === 'bank') {
    coinPos = { x: POS.bank.x + 36, y: POS.bank.y + 8 };
  } else if (st.coins === 'buyer') {
    coinPos = { x: POS.buyer.x - 36, y: POS.buyer.y - 6 };
    flowArc = { from: POS.bank, to: POS.buyer, color: 'var(--gold)' };
  } else if (st.coins === 'seller') {
    coinPos = { x: POS.seller.x - 38, y: POS.seller.y + 8 };
    flowArc = {
      from: scenario === 'murabaha' ? POS.bank : POS.buyer,
      to: POS.seller,
      color: 'var(--gold)',
    };
  } else if (st.coins === 'bank-claim') {
    coinPos = { x: POS.buyer.x + 36, y: POS.buyer.y - 8 };
    coinCount = 5;
    coinLabel = s.kVal(Math.round(100 + markup));
    flowArc = { from: POS.buyer, to: POS.bank, color: 'var(--accent)' };
  } else if (st.coins === 'bank+') {
    coinPos = { x: POS.bank.x + 38, y: POS.bank.y + 10 };
    if (scenario === 'loan') {
      const total = Math.round(100 * Math.pow(1 + rate / 100, 3));
      coinCount = Math.min(8, 4 + Math.round(rate / 5));
      coinLabel = s.kVal(total);
      flowArc = { from: POS.buyer, to: POS.bank, color: 'var(--rose)' };
    } else {
      const total = Math.round(100 + markup);
      coinCount = Math.min(7, 4 + Math.round(markup / 6));
      coinLabel = s.kVal(total);
      flowArc = { from: POS.buyer, to: POS.bank, color: 'var(--accent)' };
    }
  } else if (st.coins === 'venture') {
    coinPos = { x: POS.buyer.x, y: POS.buyer.y - 38 };
    coinCount = outcome >= 0 ? 5 : 2;
    coinLabel = s.kVal(100 + outcome);
    flowArc = { from: POS.bank, to: POS.buyer, color: 'var(--accent)' };
  } else if (st.coins === 'split') {
    coinPos = { x: POS.bank.x + 42, y: POS.bank.y + 12 };
    const net = 100 + (outcome >= 0 ? Math.round(outcome * 0.6) : outcome);
    coinCount = Math.max(1, Math.min(8, Math.round(net / 20)));
    coinLabel = s.kVal(Math.max(0, net));
    flowArc = { from: POS.buyer, to: POS.bank, color: outcome >= 0 ? 'var(--ok)' : 'var(--rose)' };
  }

  const showKey = st.key !== 'none';
  let keyPos = { x: POS.seller.x - 16, y: POS.seller.y - 54 };
  let keyOwnerLabel = s.sellerTitle;
  if (st.key === 'bank') {
    keyPos = { x: POS.bank.x + 14, y: POS.bank.y - 56 };
    keyOwnerLabel = s.bankTitle;
  } else if (st.key === 'buyer') {
    keyPos = { x: POS.buyer.x - 24, y: POS.buyer.y - 46 };
    keyOwnerLabel = s.buyerTitle;
  }

  let goodsPos = POS.goodsOnSeller;
  if (st.key === 'bank') goodsPos = POS.goodsOnBank;
  if (st.key === 'buyer') goodsPos = POS.goodsOnBuyer;
  const showGoods = scenario !== 'mudarabah' || isDamaged;

  const baseRisk = st.risk ?? { bank: 20, buyer: 20, seller: 0 };
  let bankRisk = baseRisk.bank;
  let buyerRisk = baseRisk.buyer;
  let sellerRisk = baseRisk.seller;

  if (scenario === 'loan') {
    buyerRisk = Math.min(100, baseRisk.buyer + Math.round(rate * 0.6) + (isDamaged ? 12 : 0));
    if (isDamaged && st.key === 'seller') {
      sellerRisk = Math.min(100, sellerRisk + 45);
    }
  } else if (scenario === 'murabaha') {
    if (isDamaged && st.key === 'bank') {
      bankRisk = 92;
      buyerRisk = 5;
    } else if (isDamaged && st.key === 'buyer') {
      buyerRisk = Math.min(100, baseRisk.buyer + 30);
    } else if (isDamaged && st.key === 'seller') {
      sellerRisk = 55;
    }
  } else if (scenario === 'mudarabah') {
    if (outcome < 0 || isDamaged) {
      bankRisk = Math.min(100, baseRisk.bank + Math.abs(Math.min(0, outcome)) + (isDamaged ? 20 : 0));
      buyerRisk = Math.max(20, baseRisk.buyer);
    }
  }

  const damageBearerNote = (() => {
    if (!isDamaged) return null;
    if (st.key === 'bank') return s.damageBank;
    if (st.key === 'buyer') return s.damageBuyer;
    if (st.key === 'seller') return s.damageSeller;
    return s.damageVenture;
  })();

  const scenarioKey = (scenario in s.scenarios ? scenario : 'loan') as keyof typeof s.scenarios;

  return (
    <g>
      <path
        d={`M ${POS.bank.x} ${POS.bank.y + 20} L ${POS.buyer.x} ${POS.buyer.y + 18} L ${POS.seller.x} ${POS.seller.y + 20}`}
        fill="none"
        stroke="var(--line)"
        strokeWidth={14}
        strokeLinecap="round"
        strokeLinejoin="round"
        opacity={0.7}
      />
      <path
        d={`M ${POS.bank.x} ${POS.bank.y + 20} L ${POS.buyer.x} ${POS.buyer.y + 18} L ${POS.seller.x} ${POS.seller.y + 20}`}
        fill="none"
        stroke="var(--ink-2)"
        strokeWidth={1.2}
        strokeDasharray="6 6"
        opacity={0.45}
      />

      {flowArc && (
        <path
          d={arcPath(flowArc.from, flowArc.to, 56)}
          fill="none"
          stroke={flowArc.color}
          strokeWidth={2.2}
          className="mizan-flow-path"
          markerEnd={
            flowArc.color === 'var(--rose)'
              ? 'url(#arrow-rose)'
              : flowArc.color === 'var(--accent)'
              ? 'url(#arrow-accent)'
              : 'url(#arrow-gold)'
          }
        />
      )}

      {/* Bank / Investor station */}
      <ActorGroup
        id="bank"
        x={POS.bank.x}
        y={POS.bank.y}
        focused={focus.includes('bank')}
        haloRadius={52}
      >
        <IsoPlatform
          w={2.4}
          d={2.4}
          s={30}
          label={scenario === 'mudarabah' ? s.investorLabel : s.bankFinancier}
        />
        <g transform="translate(0, -14)">
          <BankBuildingGlyph color={scenario === 'mudarabah' ? '#0F766E' : '#4A6B82'} />
        </g>
      </ActorGroup>

      {/* Buyer / Entrepreneur station */}
      <ActorGroup
        id="buyer"
        x={POS.buyer.x}
        y={POS.buyer.y}
        focused={focus.includes('buyer')}
        haloRadius={46}
      >
        <IsoPlatform
          w={2.3}
          d={2.3}
          s={30}
          label={scenario === 'mudarabah' ? s.entrepreneurLabel : s.buyerLabel}
        />
        <g transform="translate(0, -14)">
          <PersonGlyph shirt={scenario === 'mudarabah' ? '#B7791F' : '#2F6F6D'} />
        </g>
      </ActorGroup>

      {/* Seller / Market station */}
      <ActorGroup
        id="seller"
        x={POS.seller.x}
        y={POS.seller.y}
        visible={scenario !== 'mudarabah'}
        focused={focus.includes('seller')}
        haloRadius={50}
      >
        <IsoPlatform w={2.4} d={2.4} s={30} label={s.carSeller} />
        <g transform="translate(0, -14)">
          <ShopGlyph />
        </g>
      </ActorGroup>

      {/* Car / Goods actor */}
      <ActorGroup
        id="goods"
        x={goodsPos.x}
        y={goodsPos.y}
        visible={showGoods}
        focused={focus.includes('goods')}
        haloRadius={36}
      >
        <CarGlyph damaged={isDamaged} />
      </ActorGroup>

      {/* Ownership Key (Milkiyyah) */}
      <ActorGroup
        id="key"
        x={keyPos.x}
        y={keyPos.y}
        visible={showKey}
        focused={focus.includes('key')}
        haloRadius={28}
      >
        <KeyGlyph label={keyOwnerLabel} />
      </ActorGroup>

      {/* Moving Money Stack */}
      <ActorGroup
        id="coins"
        x={coinPos.x}
        y={coinPos.y}
        focused={focus.includes('coins')}
        haloRadius={28}
      >
        <CoinStackGlyph count={coinCount} label={coinLabel} />
      </ActorGroup>

      {/* Form vs Substance comparison callout */}
      {st.compare && (
        <g transform="translate(0, -138)">
          <rect
            x={-190}
            y={-22}
            width={380}
            height={42}
            rx={10}
            fill="var(--gold-soft)"
            stroke="var(--gold)"
            strokeWidth={1.2}
          />
          <text x={0} y={-5} textAnchor="middle" fontSize="10.5" fontWeight="700" fill="var(--gold)">
            {s.formVsSubstanceTitle}
          </text>
          <text x={0} y={11} textAnchor="middle" fontSize="9.5" fill="var(--ink)">
            {s.formVsSubstanceDesc}
          </text>
        </g>
      )}

      {/* Damage bearer alert banner when button active */}
      {damageBearerNote && (
        <g transform="translate(0, -96)">
          <rect
            x={-195}
            y={-15}
            width={390}
            height={28}
            rx={8}
            fill="var(--rose-soft)"
            stroke="var(--rose)"
            strokeWidth={1.2}
          />
          <text x={0} y={3} textAnchor="middle" fontSize="10.5" fontWeight="600" fill="var(--rose)">
            {damageBearerNote}
          </text>
        </g>
      )}

      {/* Live Risk Exposure Meter */}
      <ActorGroup
        id="risk"
        x={0}
        y={132}
        focused={focus.includes('risk')}
        haloRadius={60}
      >
        <rect
          x={-230}
          y={-26}
          width={460}
          height={52}
          rx={10}
          fill="var(--surface-2)"
          stroke="var(--line)"
          strokeWidth={1}
        />
        <text x={-214} y={-8} fontSize="10" fontWeight="700" fill="var(--ink-2)">
          {s.riskMeterTitle}
        </text>
        <text x={214} y={-8} textAnchor="end" fontSize="10" className="svg-mono" fill="var(--ink-2)">
          {s.scenarios[scenarioKey]}
        </text>

        <g transform="translate(-214, 4)">
          <text x={0} y={8} fontSize="9.5" fontWeight="600">
            {scenario === 'mudarabah' ? s.barInvestor : s.barBank}
          </text>
          <rect x={54} y={0} width={68} height={9} rx={4.5} fill="var(--line)" />
          <rect
            x={54}
            y={0}
            width={Math.max(4, (68 * bankRisk) / 100)}
            height={9}
            rx={4.5}
            fill={bankRisk > 55 ? 'var(--rose)' : 'var(--accent)'}
          />
          <text x={127} y={8} fontSize="9.5" className="svg-mono" fill="var(--ink-2)">
            {bankRisk}%
          </text>
        </g>

        <g transform="translate(-44, 4)">
          <text x={0} y={8} fontSize="9.5" fontWeight="600">
            {scenario === 'mudarabah' ? s.barManager : s.barBuyer}
          </text>
          <rect x={52} y={0} width={68} height={9} rx={4.5} fill="var(--line)" />
          <rect
            x={52}
            y={0}
            width={Math.max(4, (68 * buyerRisk) / 100)}
            height={9}
            rx={4.5}
            fill={buyerRisk > 55 ? 'var(--rose)' : 'var(--gold)'}
          />
          <text x={125} y={8} fontSize="9.5" className="svg-mono" fill="var(--ink-2)">
            {buyerRisk}%
          </text>
        </g>

        <g transform="translate(116, 4)">
          <text x={0} y={8} fontSize="9.5" fontWeight="600">
            {s.barSeller}
          </text>
          <rect x={42} y={0} width={44} height={9} rx={4.5} fill="var(--line)" />
          <rect
            x={42}
            y={0}
            width={sellerRisk > 0 ? Math.max(4, (44 * sellerRisk) / 100) : 0}
            height={9}
            rx={4.5}
            fill="var(--gold)"
          />
          <text x={91} y={8} fontSize="9.5" className="svg-mono" fill="var(--ink-2)">
            {sellerRisk}%
          </text>
        </g>
      </ActorGroup>
    </g>
  );
};
