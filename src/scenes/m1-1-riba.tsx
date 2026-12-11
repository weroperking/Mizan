import React, { useEffect } from 'react';
import type { SceneProps } from '../types/types';
import { ActorGroup } from '../engine/ActorPool';
import { useSceneStrings } from '../i18n/scenes';
import { IsoPlatform } from './shared/glyphs';

// Metaphor: Two growing plants — thorny debt vine compounding regardless of outcome vs shared field scaling with real harvest.

export const M1_1_RibaScene: React.FC<SceneProps> = ({
  step,
  interaction,
  onCamera,
}) => {
  const s = useSceneStrings('m1_1');

  useEffect(() => {
    onCamera({ x: -285, y: -175, w: 570, h: 350 });
  }, [onCamera]);

  const focus = step.focus ?? [];
  const amt = Number(interaction.amount ?? 10000);
  const years = Number(interaction.years ?? 5);
  const rate = Number(interaction.rate ?? 10);
  const share = Number(interaction.profitShare ?? 60);
  const outcome = Number(interaction.outcome ?? 20);

  const debtFinal = amt * Math.pow(1 + rate / 100, years);
  const sharedPnl = (amt * outcome) / 100;
  const investorFinal = sharedPnl >= 0 ? amt + (sharedPnl * share) / 100 : Math.max(0, amt + sharedPnl);

  const maxVal = Math.max(amt * 2.4, debtFinal, investorFinal, 1);
  const chartW = 190;
  const chartH = 74;

  const debtPoints = Array.from({ length: years + 1 }).map((_, y) => {
    const px = (y / years) * chartW;
    const val = amt * Math.pow(1 + rate / 100, y);
    const py = chartH - (val / maxVal) * chartH;
    return `${px.toFixed(1)},${py.toFixed(1)}`;
  });

  const sharedPoints = Array.from({ length: years + 1 }).map((_, y) => {
    const px = (y / years) * chartW;
    const progress = y / years;
    const val = amt + (investorFinal - amt) * progress;
    const py = chartH - (Math.max(0, val) / maxVal) * chartH;
    return `${px.toFixed(1)},${py.toFixed(1)}`;
  });

  const vineHeight = Math.min(82, 26 + (debtFinal / amt - 1) * 28);
  const cropHeight = Math.max(12, Math.min(80, 40 + outcome * 0.9));
  const borrowerRisk = outcome < 0 ? 92 : 68;
  const investorRisk = outcome < 0 ? 78 : 50;
  const outcomeStr = outcome >= 0 ? `+${outcome}%` : `${outcome}%`;

  return (
    <g>
      {/* Left Plot: Debt Vine */}
      <ActorGroup id="debt-vine" x={-148} y={-24} focused={focus.includes('debt-vine')} haloRadius={64}>
        <IsoPlatform
          w={2.8}
          d={2.4}
          s={30}
          topFill="#EFE2DF"
          leftFill="#DEC9C5"
          rightFill="#C9B0AC"
          label={s.debtVine}
        />
        <path
          d={`M 0 0 Q -18 ${-vineHeight * 0.35} 8 ${-vineHeight * 0.65} T -4 ${-vineHeight}`}
          fill="none"
          stroke="var(--rose)"
          strokeWidth={4.5}
          strokeLinecap="round"
        />
        <circle cx={-4} cy={-vineHeight} r={7} fill="var(--rose)" />
        <text x={0} y={-vineHeight - 13} textAnchor="middle" fontSize="10" fontWeight="700" className="svg-mono" fill="var(--rose)">
          {Math.round(debtFinal).toLocaleString()}
        </text>
      </ActorGroup>

      {/* Right Plot: Shared Venture Field */}
      <ActorGroup id="shared-field" x={148} y={-24} focused={focus.includes('shared-field')} haloRadius={64}>
        <IsoPlatform
          w={2.8}
          d={2.4}
          s={30}
          topFill="#E2EFE6"
          leftFill="#C8DFD0"
          rightFill="#AFCBB8"
          label={s.sharedField}
        />
        {[-18, 0, 18].map((sx, idx) => (
          <g key={idx} transform={`translate(${sx}, 0)`}>
            <line
              x1={0}
              y1={0}
              x2={0}
              y2={-cropHeight + idx * 4}
              stroke={outcome >= 0 ? 'var(--ok)' : 'var(--gold)'}
              strokeWidth={3.5}
              strokeLinecap="round"
            />
            <ellipse
              cx={0}
              cy={-cropHeight + idx * 4}
              rx={7}
              ry={4.5}
              fill={outcome >= 0 ? 'var(--ok)' : 'var(--gold)'}
            />
          </g>
        ))}
        <text
          x={0}
          y={-cropHeight - 12}
          textAnchor="middle"
          fontSize="10"
          fontWeight="700"
          className="svg-mono"
          fill={outcome >= 0 ? 'var(--ok)' : 'var(--gold)'}
        >
          {Math.round(investorFinal).toLocaleString()}
        </text>
      </ActorGroup>

      {/* Two Live Charts */}
      <ActorGroup id="charts" x={0} y={64} focused={focus.includes('charts')} haloRadius={80}>
        <g transform="translate(-235, -36)">
          <rect x={-12} y={-20} width={214} height={106} rx={10} fill="var(--surface-2)" stroke="var(--line)" />
          <text x={0} y={-5} fontSize="9" fontWeight="700" fill="var(--rose)">
            {s.debtChartTitle(rate, years)}
          </text>
          <line x1={0} y1={chartH} x2={chartW} y2={chartH} stroke="var(--line)" />
          <polyline fill="none" stroke="var(--rose)" strokeWidth={2.5} points={debtPoints.join(' ')} />
        </g>

        <g transform="translate(45, -36)">
          <rect x={-12} y={-20} width={214} height={106} rx={10} fill="var(--surface-2)" stroke="var(--line)" />
          <text x={0} y={-5} fontSize="9" fontWeight="700" fill="var(--ok)">
            {s.investorChartTitle(outcomeStr)}
          </text>
          <line x1={0} y1={chartH} x2={chartW} y2={chartH} stroke="var(--line)" />
          <polyline
            fill="none"
            stroke={outcome >= 0 ? 'var(--ok)' : 'var(--gold)'}
            strokeWidth={2.5}
            points={sharedPoints.join(' ')}
          />
        </g>
      </ActorGroup>

      {/* Who bears the loss meter */}
      <ActorGroup id="loss-meter" x={0} y={145} focused={focus.includes('loss-meter')} haloRadius={60}>
        <rect x={-250} y={-22} width={500} height={44} rx={10} fill="var(--surface)" stroke="var(--line)" />
        <text x={-236} y={-5} fontSize="9" fontWeight="700" fill="var(--ink-2)">
          {s.whoBearsLoss}
        </text>
        <text x={-236} y={12} fontSize="9" fontWeight="600" fill="var(--rose)">
          {s.loanLoss(borrowerRisk)}
        </text>
        <text x={236} y={12} textAnchor="end" fontSize="9" fontWeight="600" fill="var(--accent)">
          {s.sharingLoss(investorRisk)}
        </text>
      </ActorGroup>
    </g>
  );
};
