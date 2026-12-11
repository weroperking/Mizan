import React, { useEffect } from 'react';
import type { SceneProps } from '../types/types';
import { ActorGroup } from '../engine/ActorPool';
import { useSceneStrings } from '../i18n/scenes';
import { arcPath } from '../lib/iso';
import {
  CoinGlyph,
  CoinStackGlyph,
  FundJarGlyph,
  IsoPlatform,
  PersonGlyph,
} from './shared/glyphs';

// Metaphor: A communal stone water well (Tabarru' in, claims out, surplus returns to participants) vs insurer corporate tank.

export const M4_2_TakafulScene: React.FC<SceneProps> = ({
  step,
  interaction,
  onCamera,
}) => {
  const s = useSceneStrings('m4_2');

  useEffect(() => {
    onCamera({ x: -280, y: -175, w: 560, h: 350 });
  }, [onCamera]);

  const focus = step.focus ?? [];
  const isConv = interaction.model === 'conventional';
  const claims = Number(interaction.claimRate ?? 50);
  const fee = 15;
  const surplus = Math.max(0, 100 - fee - claims);
  const deficit = Math.max(0, claims + fee - 100);
  const wellFill = deficit > 0 ? 0.14 : Math.max(0.22, (100 - claims) / 100);

  return (
    <g>
      {/* Left: Participants contributing */}
      <ActorGroup id="participants" x={-186} y={-8} focused={focus.includes('participants')} haloRadius={58}>
        <IsoPlatform w={2.3} d={2.6} s={26} label={s.members} />
        <g transform="translate(-16, -24) scale(0.8)">
          <PersonGlyph shirt="#3B6E8C" />
        </g>
        <g transform="translate(14, -10) scale(0.8)">
          <PersonGlyph shirt="#0F766E" />
        </g>
        <g transform="translate(0, 6) scale(0.8)">
          <PersonGlyph shirt="#B7791F" />
        </g>
        <path
          d={arcPath({ x: 35, y: -12 }, { x: 138, y: -26 }, 28)}
          fill="none"
          stroke={isConv ? 'var(--ink-2)' : 'var(--accent)'}
          strokeWidth={2.2}
          className="mizan-flow-path"
        />
        <text x={85} y={-44} textAnchor="middle" fontSize="9.5" fontWeight="700" fill={isConv ? 'var(--ink-2)' : 'var(--accent)'}>
          {isConv ? s.premiumsSold : s.tabarruPledge}
        </text>
      </ActorGroup>

      {/* Center: Communal Stone Well vs Commercial Vault */}
      <ActorGroup id="pool" x={-12} y={-8} focused={focus.includes('pool')} haloRadius={64}>
        <IsoPlatform
          w={2.8}
          d={2.8}
          s={28}
          label={isConv ? s.insurerTank : s.communalWell}
        />
        {isConv ? (
          <g transform="translate(0, -18) scale(1.35)">
            <FundJarGlyph fillRatio={wellFill} color="#64748B" />
          </g>
        ) : (
          <g transform="translate(0, -14)">
            <ellipse cx={0} cy={12} rx={34} ry={16} fill="#9C9588" stroke="var(--iso-stroke)" strokeWidth={1.1} />
            <rect x={-34} y={-28} width={68} height={40} fill="#B8B0A0" stroke="var(--iso-stroke)" strokeWidth={1.1} />
            <ellipse
              cx={0}
              cy={-28 + (1 - wellFill) * 26}
              rx={28}
              ry={11}
              fill={deficit > 0 ? 'var(--rose-soft)' : '#0F766E'}
              opacity={0.82}
            />
            <ellipse cx={0} cy={-28} rx={34} ry={15} fill="none" stroke="var(--iso-stroke)" strokeWidth={1.3} />
            <ellipse cx={0} cy={-28} rx={29} ry={11} fill="none" stroke="#EDE9DF" strokeWidth={2} />
          </g>
        )}

        {deficit > 0 && (
          <g transform="translate(0, -68)">
            <rect x={-74} y={-11} width={148} height={22} rx={6} fill="var(--rose-soft)" stroke="var(--rose)" />
            <text x={0} y={4} textAnchor="middle" fontSize="9" fontWeight="700" fill="var(--rose)">
              {isConv ? s.reserveDraw(deficit) : s.qardBackup(deficit)}
            </text>
          </g>
        )}
      </ActorGroup>

      {/* Right Top: Claims Outflow */}
      <ActorGroup id="claims" x={168} y={-52} focused={focus.includes('claims')} haloRadius={48}>
        <path
          d={arcPath({ x: -135, y: 36 }, { x: -35, y: 0 }, 20)}
          fill="none"
          stroke="var(--rose)"
          strokeWidth={Math.max(1.5, (claims / 100) * 4)}
          className="mizan-flow-path"
        />
        <IsoPlatform w={2.1} d={2.1} s={24} label={s.claims(claims)} />
        <g transform="translate(0, -14)">
          <CoinStackGlyph count={Math.max(1, Math.round(claims / 18))} color="#B4474B" />
        </g>
      </ActorGroup>

      {/* Right Bottom: Operator Fee & Surplus Destination */}
      <ActorGroup id="operator" x={168} y={66} focused={focus.includes('operator')} haloRadius={56}>
        <IsoPlatform
          w={2.3}
          d={2.3}
          s={24}
          label={isConv ? s.insurerProfit(surplus) : s.wakalaFee(fee)}
        />
        <g transform="translate(-20, -12)">
          <CoinGlyph color="#B7791F" label={`${fee}%`} />
        </g>
        <g transform="translate(22, -12)">
          <CoinStackGlyph
            count={Math.max(1, Math.round(surplus / 15))}
            color={isConv ? '#64748B' : '#0F766E'}
            label={isConv ? s.profitShort(surplus) : s.surplusShort(surplus)}
          />
        </g>
      </ActorGroup>

      {/* Surplus return loop in Takaful mode */}
      {!isConv && surplus > 0 && (
        <g>
          <path
            d={arcPath({ x: 145, y: 92 }, { x: -175, y: 58 }, -42)}
            fill="none"
            stroke="var(--ok)"
            strokeWidth={2}
            strokeDasharray="5 4"
            className="mizan-flow-path"
          />
          <text x={-12} y={122} textAnchor="middle" fontSize="10" fontWeight="700" fill="var(--ok)">
            {s.surplusReturn(surplus)}
          </text>
        </g>
      )}
    </g>
  );
};
