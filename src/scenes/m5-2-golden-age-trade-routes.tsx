import React, { useEffect } from 'react';
import type { SceneProps } from '../types/types';
import { ActorGroup } from '../engine/ActorPool';
import { arcPath } from '../lib/iso';
import {
  BankBuildingGlyph,
  CivicBuildingGlyph,
  DocumentGlyph,
  LedgerBookGlyph,
  WheatSackGlyph,
} from './shared/glyphs';
import { useSceneStrings } from '../i18n/scenes';

// Metaphor: Isometric trade corridor from Córdoba to Guangzhou with sakk, suftaja, and waqf hubs.

export const M5_2_TradeRoutesScene: React.FC<SceneProps> = ({
  step,
  interaction,
  onCamera,
}) => {
  const s = useSceneStrings('m5_2');
  useEffect(() => {
    onCamera({ x: -285, y: -175, w: 570, h: 350 });
  }, [onCamera]);

  const focus = step.focus ?? [];
  const activeHub = String(interaction.hub ?? 'baghdad');
  const layer = String(interaction.layer ?? 'instruments');

  const isSelected = (id: string) => activeHub === id || focus.includes(id);

  return (
    <g>
      {/* Isometric Trade Corridor Parchment Slab */}
      <polygon
        points="-265,24 -30,-116 265,-24 30,116"
        fill="var(--surface-2)"
        stroke="var(--iso-stroke)"
        strokeWidth={1.3}
      />

      {/* Curved Sea & Overland Trade Arcs connecting the 4 hubs */}
      <path
        d={arcPath({ x: -190, y: 26 }, { x: -64, y: 8 }, 28)}
        fill="none"
        stroke="var(--accent)"
        strokeWidth={2.2}
        className="mizan-flow-path"
      />
      <path
        d={arcPath({ x: -64, y: 8 }, { x: 64, y: -18 }, 30)}
        fill="none"
        stroke="var(--gold)"
        strokeWidth={2.4}
        className="mizan-flow-path"
      />
      <path
        d={arcPath({ x: 64, y: -18 }, { x: 192, y: -44 }, 28)}
        fill="none"
        stroke="var(--accent)"
        strokeWidth={2.2}
        strokeDasharray="6 4"
        className="mizan-flow-path"
      />

      {/* Overlay Banner */}
      <g transform="translate(0, -140)">
        <rect x={-168} y={-15} width={336} height={30} rx={8} fill="var(--surface)" stroke="var(--line)" />
        <text x={0} y={4} textAnchor="middle" fontSize="10" fontWeight="700" fill="var(--ink)">
          {layer === 'instruments'
            ? s.layers.instruments
            : layer === 'institutions'
            ? s.layers.institutions
            : s.layers.debates}
        </text>
      </g>

      {/* Hub 1: Córdoba & Fez */}
      <ActorGroup id="cordoba" x={-190} y={26} focused={isSelected('cordoba')} haloRadius={48}>
        <ellipse cx={0} cy={14} rx={36} ry={17} fill="var(--surface)" stroke={activeHub === 'cordoba' ? 'var(--accent)' : 'var(--line)'} strokeWidth={1.5} />
        <g transform="translate(0, -6) scale(0.75)">
          <CivicBuildingGlyph color="#B7791F" kind="school" />
        </g>
        <text x={0} y={44} textAnchor="middle" fontSize="9.5" fontWeight="700" fill="var(--ink)">
          {s.hubs.cordoba.title}
        </text>
        <text x={0} y={56} textAnchor="middle" fontSize="8.5" fill="var(--ink-2)">
          {layer === 'institutions' ? s.hubs.cordoba.instSub : s.hubs.cordoba.otherSub}
        </text>
      </ActorGroup>

      {/* Hub 2: Cairo (Geniza) */}
      <ActorGroup id="cairo" x={-64} y={8} focused={isSelected('cairo')} haloRadius={48}>
        <ellipse cx={0} cy={14} rx={36} ry={17} fill="var(--surface)" stroke={activeHub === 'cairo' ? 'var(--accent)' : 'var(--line)'} strokeWidth={1.5} />
        <g transform="translate(0, -6) scale(0.78)">
          {layer === 'institutions' ? <CivicBuildingGlyph color="#0F766E" kind="hospital" /> : <LedgerBookGlyph color="#3B6E8C" />}
        </g>
        <text x={0} y={44} textAnchor="middle" fontSize="9.5" fontWeight="700" fill="var(--ink)">
          {s.hubs.cairo.title}
        </text>
        <text x={0} y={56} textAnchor="middle" fontSize="8.5" fill="var(--ink-2)">
          {layer === 'institutions' ? s.hubs.cairo.instSub : s.hubs.cairo.otherSub}
        </text>
      </ActorGroup>

      {/* Hub 3: Baghdad & Basra */}
      <ActorGroup id="baghdad" x={64} y={-18} focused={isSelected('baghdad')} haloRadius={52}>
        <ellipse cx={0} cy={14} rx={38} ry={18} fill="var(--surface)" stroke={activeHub === 'baghdad' ? 'var(--accent)' : 'var(--line)'} strokeWidth={1.6} />
        <g transform="translate(-10, -8) scale(0.72)">
          <BankBuildingGlyph color="#4A5D6E" />
        </g>
        <g transform="translate(18, -4) scale(0.72)">
          <DocumentGlyph sealed={false} />
        </g>
        <text x={0} y={46} textAnchor="middle" fontSize="9.5" fontWeight="700" fill="var(--ink)">
          {s.hubs.baghdad.title}
        </text>
        <text x={0} y={58} textAnchor="middle" fontSize="8.5" fill="var(--accent)">
          {layer === 'institutions' ? s.hubs.baghdad.instSub : s.hubs.baghdad.otherSub}
        </text>
      </ActorGroup>

      {/* Hub 4: Samarkand -> Guangzhou */}
      <ActorGroup id="east" x={192} y={-44} focused={isSelected('east')} haloRadius={48}>
        <ellipse cx={0} cy={14} rx={36} ry={17} fill="var(--surface)" stroke={activeHub === 'east' ? 'var(--accent)' : 'var(--line)'} strokeWidth={1.5} />
        <g transform="translate(0, -6) scale(0.8)">
          <WheatSackGlyph color="#C9A86A" />
        </g>
        <text x={0} y={44} textAnchor="middle" fontSize="9.5" fontWeight="700" fill="var(--ink)">
          {s.hubs.east.title}
        </text>
        <text x={0} y={56} textAnchor="middle" fontSize="8.5" fill="var(--ink-2)">
          {layer === 'institutions' ? s.hubs.east.instSub : s.hubs.east.otherSub}
        </text>
      </ActorGroup>

      {/* Bottom Readout Strip */}
      <g transform="translate(0, 126)">
        <rect x={-255} y={-18} width={510} height={34} rx={8} fill="var(--surface)" stroke="var(--line)" />
        <text x={0} y={4} textAnchor="middle" fontSize="9" fontWeight="600" fill="var(--ink-2)">
          {layer === 'debates' ? s.debatesStrip : s.defaultStrip}
        </text>
      </g>
    </g>
  );
};
