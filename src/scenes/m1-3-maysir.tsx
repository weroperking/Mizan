import React, { useEffect } from 'react';
import type { SceneProps } from '../types/types';
import { ActorGroup } from '../engine/ActorPool';
import { useSceneStrings } from '../i18n/scenes';
import { arcPath } from '../lib/iso';
import {
  CoinGlyph,
  FundJarGlyph,
  IsoPlatform,
  PersonGlyph,
  ScaleGlyph,
  ShopGlyph,
  WheatSackGlyph,
} from './shared/glyphs';

// Metaphor: Zero-sum pot (one takes others' stakes) vs linked value-creating chain.

export const M1_3_MaysirScene: React.FC<SceneProps> = ({
  step,
  interaction,
  onCamera,
}) => {
  const s = useSceneStrings('m1_3');

  useEffect(() => {
    onCamera({ x: -275, y: -165, w: 550, h: 330 });
  }, [onCamera]);

  const focus = step.focus ?? [];
  const isVenture = interaction.mode === 'venture' || Boolean(interaction.realAsset);

  return (
    <g>
      {/* Left/Center Zone: Zero-sum Pot vs Venture Chain */}
      <ActorGroup
        id="pot"
        x={0}
        y={-8}
        visible={!isVenture}
        focused={focus.includes('pot')}
        haloRadius={80}
      >
        <IsoPlatform
          w={4.8}
          d={2.6}
          s={30}
          topFill="#EFE2DF"
          leftFill="#DEC9C5"
          rightFill="#C9B0AC"
          hatched
          label={s.zeroSumPot}
        />
        <g transform="translate(0, -14)">
          <FundJarGlyph fillRatio={0.8} color="var(--rose)" label={s.stakePot} />
        </g>

        {/* Three players around pot */}
        <ActorGroup id="players" x={-105} y={10} focused={focus.includes('players')} haloRadius={28}>
          <PersonGlyph shirt="#B4474B" label={s.playerA} />
        </ActorGroup>
        <g transform="translate(105, 10)">
          <PersonGlyph shirt="#2F7D4F" label={s.winner} />
        </g>
        <g transform="translate(0, -76)">
          <PersonGlyph shirt="#5B6068" label={s.playerB} />
        </g>

        <path
          d={arcPath({ x: -90, y: 0 }, { x: -16, y: -18 }, 24)}
          fill="none"
          stroke="var(--rose)"
          strokeWidth={1.8}
          className="mizan-flow-path"
          markerEnd="url(#arrow-rose)"
        />
        <path
          d={arcPath({ x: 18, y: -18 }, { x: 90, y: 0 }, 24)}
          fill="none"
          stroke="var(--gold)"
          strokeWidth={2}
          className="mizan-flow-path"
          markerEnd="url(#arrow-gold)"
        />
      </ActorGroup>

      {/* Value-Creating Chain when venture or realAsset active */}
      <ActorGroup
        id="chain"
        x={0}
        y={-8}
        visible={isVenture}
        focused={focus.includes('chain')}
        haloRadius={95}
      >
        <IsoPlatform
          w={5.8}
          d={2.5}
          s={30}
          topFill="#E2EFE6"
          leftFill="#C8DFD0"
          rightFill="#AFCBB8"
          label={s.valueChain}
        />
        <g transform="translate(-145, -16)">
          <CoinGlyph scale={1.2} label={s.capital} />
        </g>
        <g transform="translate(-35, -18)">
          <WheatSackGlyph label={s.rawGoods} />
        </g>
        <g transform="translate(75, -18)">
          <ShopGlyph />
        </g>
        <g transform="translate(155, -12)">
          <PersonGlyph shirt="#0F766E" label={s.customer} />
        </g>

        <path
          d={arcPath({ x: -125, y: -16 }, { x: -55, y: -18 }, 20)}
          fill="none"
          stroke="var(--accent)"
          strokeWidth={2}
          className="mizan-flow-path"
          markerEnd="url(#arrow-accent)"
        />
        <path
          d={arcPath({ x: -12, y: -18 }, { x: 48, y: -18 }, 20)}
          fill="none"
          stroke="var(--accent)"
          strokeWidth={2}
          className="mizan-flow-path"
          markerEnd="url(#arrow-accent)"
        />
        <path
          d={arcPath({ x: 102, y: -14 }, { x: 140, y: -12 }, 18)}
          fill="none"
          stroke="var(--ok)"
          strokeWidth={2}
          className="mizan-flow-path"
          markerEnd="url(#arrow-accent)"
        />
      </ActorGroup>

      {/* Bottom: Modern Contested Cases Scale */}
      <ActorGroup id="debates" x={0} y={118} focused={focus.includes('debates')} haloRadius={60}>
        <rect x={-236} y={-24} width={472} height={54} rx={10} fill="var(--surface-2)" stroke="var(--line)" />
        <g transform="translate(-194, 8) scale(0.65)">
          <ScaleGlyph tilt={isVenture ? -5 : 5} />
        </g>
        <text x={-152} y={-5} fontSize="10" fontWeight="700" fill="var(--ink-2)">
          {s.contestedCasesTitle}
        </text>
        <text x={-152} y={12} fontSize="9.5" fill="var(--ink)">
          {s.contestedCasesList}
        </text>
      </ActorGroup>
    </g>
  );
};
