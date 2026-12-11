import React, { useEffect } from 'react';
import type { SceneProps } from '../types/types';
import { ActorGroup } from '../engine/ActorPool';
import { useSceneStrings } from '../i18n/scenes';
import { arcPath } from '../lib/iso';
import { computeZakat } from '../lessons/m3-1-zakat';
import { IsoPlatform } from './shared/glyphs';

// Metaphor: Wealth reservoir with a Nisab spillway line feeding eight recipient channels when hawl completes.

export const M3_1_ZakatScene: React.FC<SceneProps> = ({
  step,
  interaction,
  onCamera,
}) => {
  const s = useSceneStrings('m3_1');

  useEffect(() => {
    onCamera({ x: -280, y: -170, w: 560, h: 340 });
  }, [onCamera]);

  const focus = step.focus ?? [];
  const z = computeZakat(interaction);
  const fillPct = Math.min(1, z.net / Math.max(z.nisabValue * 2, 1));
  const nisabPct = Math.min(0.85, z.nisabValue / Math.max(z.nisabValue * 2, 1));
  const isFlowing = z.due > 0;

  const tankH = 128;
  const waterH = Math.round(tankH * fillPct);
  const nisabY = 48 - Math.round(tankH * nisabPct);
  const stdLabel = z.nisabStd === 'gold' ? s.stdGold : s.stdSilver;

  return (
    <g>
      {/* Wealth Reservoir Tank */}
      <ActorGroup id="reservoir" x={-145} y={10} focused={focus.includes('reservoir')} haloRadius={72}>
        <IsoPlatform w={3.0} d={2.4} s={28} label={s.netWealth(z.net.toLocaleString())} />

        <rect
          x={-52}
          y={48 - tankH}
          width={104}
          height={tankH}
          rx={8}
          fill="var(--surface)"
          stroke="var(--iso-stroke)"
          strokeWidth={1.4}
        />

        {waterH > 0 && (
          <rect
            x={-50}
            y={48 - waterH}
            width={100}
            height={waterH}
            rx={6}
            fill={isFlowing ? 'var(--accent)' : 'var(--gold)'}
            opacity={0.72}
          />
        )}

        {/* Nisab line */}
        <ActorGroup id="nisab-line" x={0} y={nisabY} focused={focus.includes('nisab-line')} haloRadius={40}>
          <line x1={-60} y1={0} x2={60} y2={0} stroke="var(--rose)" strokeWidth={2.2} strokeDasharray="5 3" />
          <rect x={-62} y={-19} width={124} height={16} rx={4} fill="var(--surface)" stroke="var(--rose)" />
          <text x={0} y={-8} textAnchor="middle" fontSize="8.5" fontWeight="700" fill="var(--rose)">
            {s.nisabLine(z.nisabValue.toLocaleString(), stdLabel)}
          </text>
        </ActorGroup>

        {/* Hawl status badge */}
        <g transform="translate(0, -104)">
          <rect
            x={-68}
            y={-12}
            width={136}
            height={22}
            rx={6}
            fill={z.hawl ? 'var(--ok-soft)' : 'var(--gold-soft)'}
            stroke={z.hawl ? 'var(--ok)' : 'var(--gold)'}
          />
          <text
            x={0}
            y={2.5}
            textAnchor="middle"
            fontSize="9"
            fontWeight="700"
            fill={z.hawl ? 'var(--ok)' : 'var(--gold)'}
          >
            {z.hawl ? s.hawlComplete : s.hawlIncomplete}
          </text>
        </g>
      </ActorGroup>

      {/* Spillway & 8 Recipient Channels */}
      <ActorGroup id="channels" x={115} y={0} focused={focus.includes('channels')} haloRadius={95}>
        <rect x={-122} y={-128} width={254} height={258} rx={12} fill="var(--surface-2)" stroke="var(--line)" />
        <text x={5} y={-108} textAnchor="middle" fontSize="9.5" fontWeight="700" fill="var(--ink-2)">
          {s.channelsHeader(z.due.toLocaleString())}
        </text>

        {s.channels.map((label, idx) => {
          const cy = -84 + idx * 26;
          return (
            <g key={idx} transform={`translate(-105, ${cy})`}>
              <path
                d={arcPath({ x: -95, y: -15 - idx * 8 }, { x: 0, y: 8 }, 8)}
                fill="none"
                stroke={isFlowing ? 'var(--accent)' : 'var(--line)'}
                strokeWidth={isFlowing ? 1.8 : 1}
                className={isFlowing ? 'mizan-flow-path' : undefined}
              />
              <rect
                x={0}
                y={0}
                width={220}
                height={19}
                rx={5}
                fill={isFlowing ? 'var(--surface)' : 'var(--bg)'}
                stroke={isFlowing ? 'var(--accent)' : 'var(--line)'}
              />
              <text x={8} y={13} fontSize="9" fontWeight="600" fill={isFlowing ? 'var(--ink)' : 'var(--ink-2)'}>
                {label}
              </text>
              <text
                x={212}
                y={13}
                textAnchor="end"
                fontSize="9"
                className="svg-mono"
                fill={isFlowing ? 'var(--accent)' : 'var(--ink-2)'}
              >
                {isFlowing ? `~$${Math.round(z.due / 8).toLocaleString()}` : '$0'}
              </text>
            </g>
          );
        })}
      </ActorGroup>
    </g>
  );
};
