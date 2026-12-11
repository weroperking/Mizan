import React, { useEffect } from 'react';
import type { SceneProps } from '../types/types';
import { ActorGroup } from '../engine/ActorPool';
import { useSceneStrings } from '../i18n/scenes';
import { calculateMirath } from '../lib/mirath';
import { mirathInputFromInteraction } from '../lessons/m3-3-mirath';

// Metaphor: Estate pie slicing itself into exact Quranic fractions tied to an interactive family tree.

const SLICE_COLORS = ['#0F766E', '#B7791F', '#3B6E8C', '#2F7D4F', '#7D5A82', '#C87D55'];

function polarPoint(cx: number, cy: number, rx: number, ry: number, angle: number) {
  return {
    x: cx + rx * Math.cos(angle),
    y: cy + ry * Math.sin(angle),
  };
}

function wrapTwoLines(text: string, maxFirst: number): [string, string] {
  if (text.length <= maxFirst) return [text, ''];
  const idx = text.lastIndexOf(' ', maxFirst);
  if (idx > 8) {
    return [text.slice(0, idx), text.slice(idx + 1)];
  }
  return [text.slice(0, maxFirst), text.slice(maxFirst)];
}

export const M3_3_MirathScene: React.FC<SceneProps> = ({
  step,
  interaction,
  onCamera,
}) => {
  const s = useSceneStrings('m3_3');

  useEffect(() => {
    onCamera({ x: -280, y: -170, w: 560, h: 340 });
  }, [onCamera]);

  const focus = step.focus ?? [];
  const input = mirathInputFromInteraction(interaction);
  const res = calculateMirath(input);
  const hasDesc = input.sons > 0 || input.daughters > 0;

  const cx = -115;
  const cy = 22;
  const rx = 92;
  const ry = 54;

  let currentAngle = -Math.PI / 2;
  const slices = res.shares.map((sh, idx) => {
    const sweep = sh.ratio * Math.PI * 2;
    const start = currentAngle;
    const end = currentAngle + sweep;
    currentAngle = end;

    const p1 = polarPoint(cx, cy, rx, ry, start);
    const p2 = polarPoint(cx, cy, rx, ry, end);
    const largeArc = sweep > Math.PI ? 1 : 0;
    const d =
      sh.ratio >= 0.999
        ? `M ${cx - rx} ${cy} A ${rx} ${ry} 0 1 0 ${cx + rx} ${cy} A ${rx} ${ry} 0 1 0 ${cx - rx} ${cy} Z`
        : `M ${cx} ${cy} L ${p1.x.toFixed(1)} ${p1.y.toFixed(1)} A ${rx} ${ry} 0 ${largeArc} 1 ${p2.x.toFixed(1)} ${p2.y.toFixed(1)} Z`;

    const mid = start + sweep / 2;
    const labelPt = polarPoint(cx, cy, rx * 0.62, ry * 0.62, mid);

    let locLabel = sh.label;
    let locWhy = sh.why;
    if (sh.id === 'husband') {
      locLabel = s.shareLabels.husband;
      locWhy = hasDesc ? s.shareWhy.husbandDesc : s.shareWhy.husbandNoDesc;
    } else if (sh.id === 'wife') {
      locLabel = s.shareLabels.wife;
      locWhy = hasDesc ? s.shareWhy.wifeDesc : s.shareWhy.wifeNoDesc;
    } else if (sh.id === 'mother') {
      locLabel = s.shareLabels.mother;
      locWhy = hasDesc ? s.shareWhy.motherDesc : s.shareWhy.motherNoDesc;
    } else if (sh.id === 'father') {
      locLabel = s.shareLabels.father;
      locWhy =
        input.sons > 0
          ? s.shareWhy.fatherSon
          : input.daughters > 0
          ? s.shareWhy.fatherDaughtersOnly
          : s.shareWhy.fatherNoDesc;
    } else if (sh.id === 'daughters') {
      locLabel = s.shareLabels.daughters(input.daughters);
      locWhy =
        input.sons > 0
          ? s.shareWhy.sonsResidue21
          : input.daughters === 1
          ? s.shareWhy.daughter1
          : s.shareWhy.daughtersMany;
    } else if (sh.id === 'sons') {
      locLabel = s.shareLabels.sons(input.sons);
      locWhy = input.daughters > 0 ? s.shareWhy.sonsResidue21 : s.shareWhy.sonsResidueOnly;
    }
    if (res.isAwl) {
      locWhy += s.shareWhy.awlSuffix;
    }

    return { ...sh, locLabel, locWhy, d, labelPt, color: SLICE_COLORS[idx % SLICE_COLORS.length] };
  });

  const localizedNotice = (() => {
    if (!res.notice) return undefined;
    if (input.husband && input.wife) return s.notices.bothSpouses;
    if (input.outOfScopeHeirs) return s.notices.outOfScope;
    if (!input.husband && !input.wife && !input.mother && !input.father && input.sons === 0 && input.daughters === 0) {
      return s.notices.noHeirs;
    }
    if ((input.husband || input.wife) && input.mother && input.father && !hasDesc) {
      return s.notices.umariyyatayn;
    }
    if (res.isAwl) {
      const m = res.notice.match(/(\d+(?:\.\d+)?)\/12/);
      return s.notices.awl(Number(m ? m[1] : 13));
    }
    if (res.status === 'needs-scholar') {
      const m = res.notice.match(/(\d+)\/(\d+)/);
      return s.notices.radd(Number(m ? m[1] : 1), Number(m ? m[2] : 6));
    }
    return res.notice;
  })();

  const [noticeLine1, noticeLine2] = localizedNotice ? wrapTwoLines(localizedNotice, 46) : ['', ''];

  const nodes = [
    { id: 'mother', label: s.mother, active: input.mother, x: -170, y: -116 },
    { id: 'father', label: s.father, active: input.father, x: -98, y: -116 },
    { id: 'spouse', label: input.husband ? s.husband : input.wife ? s.wife : s.noSpouse, active: input.husband || input.wife, x: -24, y: -116 },
    { id: 'sons', label: s.sons(input.sons), active: input.sons > 0, x: -145, y: -74 },
    { id: 'daughters', label: s.daughters(input.daughters), active: input.daughters > 0, x: -55, y: -74 },
  ];

  return (
    <g>
      {/* Top-Left: Family Tree Indicator */}
      <ActorGroup id="tree" x={0} y={0} focused={focus.includes('tree')} haloRadius={80}>
        <line x1={-134} y1={-105} x2={-134} y2={-86} stroke="var(--line)" strokeWidth={1.5} />
        <line x1={-145} y1={-86} x2={-55} y2={-86} stroke="var(--line)" strokeWidth={1.5} />
        {nodes.map((n) => (
          <g key={n.id} transform={`translate(${n.x}, ${n.y})`}>
            <rect
              x={-35}
              y={-11}
              width={70}
              height={22}
              rx={6}
              fill={n.active ? 'var(--accent-soft)' : 'var(--surface-2)'}
              stroke={n.active ? 'var(--accent)' : 'var(--line)'}
              opacity={n.active ? 1 : 0.45}
            />
            <text
              x={0}
              y={3.5}
              textAnchor="middle"
              fontSize="8.5"
              fontWeight={n.active ? '700' : '500'}
              fill={n.active ? 'var(--accent)' : 'var(--ink-2)'}
            >
              {n.label}
            </text>
          </g>
        ))}
      </ActorGroup>

      {/* Bottom-Left: Isometric Estate Cake */}
      <ActorGroup id="estate" x={0} y={0} focused={focus.includes('estate')} haloRadius={95}>
        <ellipse cx={cx} cy={cy + 14} rx={rx} ry={ry} fill="var(--iso-platform-right)" stroke="var(--iso-stroke)" />
        <ellipse cx={cx} cy={cy} rx={rx} ry={ry} fill="var(--surface-2)" stroke="var(--iso-stroke)" />

        {slices.map((sl) => (
          <g key={sl.id}>
            <path d={sl.d} fill={sl.color} stroke="#FFFFFF" strokeWidth={1.5} opacity={0.92} />
            {sl.ratio >= 0.08 && (
              <text
                x={sl.labelPt.x}
                y={sl.labelPt.y + 3}
                textAnchor="middle"
                fontSize="10"
                fontWeight="700"
                fill="#FFFFFF"
                className="svg-mono"
              >
                {sl.fractionLabel}
              </text>
            )}
          </g>
        ))}

        {/* Wasiyyah deduction badge */}
        <ActorGroup id="wasiyyah" x={cx} y={cy + 86} focused={focus.includes('wasiyyah')} haloRadius={45}>
          <rect x={-106} y={-12} width={212} height={24} rx={6} fill="var(--surface)" stroke="var(--line)" />
          <text x={0} y={3.5} textAnchor="middle" fontSize="9" className="svg-mono" fill="var(--ink)">
            {s.willSummary(input.wasiyyahPct, res.wasiyyahAmount.toLocaleString(), res.netAfterWasiyyah.toLocaleString())}
          </text>
        </ActorGroup>
      </ActorGroup>

      {/* Right Panel: Computed Heir Shares & Awl/Scholar Notices */}
      <ActorGroup id="shares" x={135} y={-8} focused={focus.includes('shares')} haloRadius={95}>
        <rect x={-120} y={-130} width={250} height={268} rx={12} fill="var(--surface-2)" stroke="var(--line)" />
        <text x={5} y={-110} textAnchor="middle" fontSize="10" fontWeight="700" fill="var(--ink-2)">
          {s.distributedShares}
        </text>

        {localizedNotice && (
          <g transform="translate(5, -76)">
            <rect
              x={-112}
              y={-22}
              width={224}
              height={46}
              rx={8}
              fill={res.status === 'awl' ? 'var(--gold-soft)' : 'var(--rose-soft)'}
              stroke={res.status === 'awl' ? 'var(--gold)' : 'var(--rose)'}
            />
            <text
              x={0}
              y={-5}
              textAnchor="middle"
              fontSize="9"
              fontWeight="700"
              fill={res.status === 'awl' ? 'var(--gold)' : 'var(--rose)'}
            >
              {res.status === 'awl' ? s.awlHeading : s.scholarNoticeHeading}
            </text>
            <text x={0} y={10} textAnchor="middle" fontSize="8" fill="var(--ink)">
              {noticeLine1}
            </text>
            {noticeLine2 && (
              <text x={0} y={20} textAnchor="middle" fontSize="8" fill="var(--ink)">
                {noticeLine2}
              </text>
            )}
          </g>
        )}

        {slices.map((sl, idx) => {
          const sy = (localizedNotice ? -18 : -84) + idx * 34;
          return (
            <g key={sl.id} transform={`translate(-105, ${sy})`}>
              <rect x={0} y={0} width={220} height={28} rx={6} fill="var(--surface)" stroke="var(--line)" />
              <rect x={0} y={0} width={6} height={28} rx={2} fill={sl.color} />
              <text x={14} y={12} fontSize="10" fontWeight="700" fill="var(--ink)">
                {sl.locLabel}
              </text>
              <text x={14} y={23} fontSize="7.8" fill="var(--ink-2)">
                {sl.locWhy.slice(0, 34)}
              </text>
              <text x={212} y={12} textAnchor="end" fontSize="10" fontWeight="700" className="svg-mono" fill={sl.color}>
                {sl.fractionLabel}
              </text>
              <text x={212} y={23} textAnchor="end" fontSize="8.5" className="svg-mono" fill="var(--ink-2)">
                ${sl.amount.toLocaleString()}
              </text>
            </g>
          );
        })}
      </ActorGroup>
    </g>
  );
};
