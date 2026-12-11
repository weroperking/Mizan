import React, { useEffect } from 'react';
import type { SceneProps } from '../types/types';
import { ActorGroup } from '../engine/ActorPool';
import {
  DocumentGlyph,
  ScaleGlyph,
  ShieldGlyph,
} from './shared/glyphs';
import { useSceneStrings } from '../i18n/scenes';

// Metaphor: A seven-room architectural blueprint of a state with a two-sided flip wall
// (Classical Sharia vs Modern Civil/Common Law) and a comparative case simulator.

type RoomId =
  | 'constitution'
  | 'methodology'
  | 'commercial'
  | 'criminal'
  | 'family'
  | 'international'
  | 'finance';

const ROOM_LAYOUT: ReadonlyArray<{ id: RoomId; num: string; x: number; y: number }> = [
  { id: 'constitution', num: '1', x: -195, y: -96 },
  { id: 'methodology', num: '2', x: -65, y: -96 },
  { id: 'commercial', num: '3', x: 65, y: -96 },
  { id: 'criminal', num: '4', x: 195, y: -96 },
  { id: 'family', num: '5', x: -130, y: -12 },
  { id: 'international', num: '6', x: 0, y: -12 },
  { id: 'finance', num: '7', x: 130, y: -12 },
];

export const M6_1_SevenDomainScene: React.FC<SceneProps> = ({
  step,
  interaction,
  onCamera,
}) => {
  const s = useSceneStrings('m6_1');
  useEffect(() => {
    onCamera({ x: -285, y: -175, w: 570, h: 350 });
  }, [onCamera]);

  const focus = step.focus ?? [];
  const activeDomain = String(interaction.domain ?? 'constitution');
  const side = String(interaction.side ?? 'both');
  const casePreset = String(interaction.casePreset ?? 'contract-dispute');
  const currentLayout = ROOM_LAYOUT.find((r) => r.id === activeDomain) ?? ROOM_LAYOUT[0];
  const currentRoomText = s.rooms[currentLayout.id];

  return (
    <g>
      {/* Blueprint Outer Floorplan Frame */}
      <rect
        x={-264}
        y={-144}
        width={528}
        height={180}
        rx={12}
        fill="var(--surface-2)"
        stroke="var(--iso-stroke)"
        strokeWidth={1.4}
      />

      {/* Seven Domain Rooms */}
      <ActorGroup id="rooms" x={0} y={0} focused={focus.includes('rooms')} haloRadius={130}>
        {ROOM_LAYOUT.map((room) => {
          const isSel = room.id === activeDomain;
          const roomText = s.rooms[room.id];
          return (
            <g key={room.id} transform={`translate(${room.x}, ${room.y})`}>
              <rect
                x={-58}
                y={-34}
                width={116}
                height={68}
                rx={7}
                fill={isSel ? 'var(--accent-soft)' : 'var(--surface)'}
                stroke={isSel ? 'var(--accent)' : 'var(--line)'}
                strokeWidth={isSel ? 2 : 1}
              />
              <text x={-48} y={-18} fontSize="8.5" fontWeight="700" className="svg-mono" fill="var(--accent)">
                0{room.num}
              </text>
              <text x={0} y={-4} textAnchor="middle" fontSize="9.5" fontWeight="700" fill="var(--ink)">
                {roomText.label}
              </text>
              <text x={0} y={13} textAnchor="middle" fontSize="7.8" fill="var(--ink-2)">
                {side === 'modern' ? roomText.modern : roomText.sharia}
              </text>
            </g>
          );
        })}
      </ActorGroup>

      {/* Bottom Left: Two-Sided Flip Wall for Selected Room */}
      <ActorGroup id="wall" x={-96} y={96} focused={focus.includes('wall')} haloRadius={74}>
        <rect
          x={-166}
          y={-42}
          width={332}
          height={98}
          rx={10}
          fill="var(--surface)"
          stroke="var(--accent)"
          strokeWidth={1.5}
        />
        <text x={0} y={-22} textAnchor="middle" fontSize="10" fontWeight="700" fill="var(--ink)">
          {s.wallHeader(currentLayout.num, currentRoomText.label)}
        </text>

        {/* Classical Sharia face */}
        {side !== 'modern' && (
          <g transform={`translate(${side === 'both' ? -82 : 0}, 16)`}>
            <rect x={-72} y={-24} width={144} height={50} rx={6} fill="var(--accent-soft)" stroke="var(--accent)" />
            <text x={0} y={-7} textAnchor="middle" fontSize="8.8" fontWeight="700" fill="var(--accent)">
              {s.classicalSharia}
            </text>
            <text x={0} y={10} textAnchor="middle" fontSize="8.5" fill="var(--ink)">
              {currentRoomText.sharia}
            </text>
          </g>
        )}

        {/* Modern Civil/Common face */}
        {side !== 'sharia' && (
          <g transform={`translate(${side === 'both' ? 82 : 0}, 16)`}>
            <rect x={-72} y={-24} width={144} height={50} rx={6} fill="var(--gold-soft)" stroke="var(--gold)" />
            <text x={0} y={-7} textAnchor="middle" fontSize="8.8" fontWeight="700" fill="var(--gold)">
              {s.modernCivilCommon}
            </text>
            <text x={0} y={10} textAnchor="middle" fontSize="8.5" fill="var(--ink)">
              {currentRoomText.modern}
            </text>
          </g>
        )}
      </ActorGroup>

      {/* Bottom Right: Codification & Case Simulator Desk */}
      <ActorGroup id="simulator" x={172} y={96} focused={focus.includes('simulator') || focus.includes('codification')} haloRadius={64}>
        <ActorGroup id="codification" x={0} y={0} focused={false}>
          <rect x={-90} y={-42} width={180} height={98} rx={10} fill="var(--surface)" stroke="var(--line)" strokeWidth={1.4} />
          <g transform="translate(-54, 4) scale(0.68)">
            <ScaleGlyph tilt={0} />
          </g>
          <g transform="translate(-54, -18) scale(0.45)">
            <ShieldGlyph color="#0F766E" />
          </g>
          <g transform="translate(64, -12) scale(0.5)">
            <DocumentGlyph sealed={false} />
          </g>
          <text x={14} y={-20} textAnchor="middle" fontSize="9.5" fontWeight="700" fill="var(--ink)">
            {s.caseSimulator}
          </text>
          <text x={14} y={-2} textAnchor="middle" fontSize="8.5" fontWeight="600" fill="var(--accent)">
            {casePreset === 'theft-case'
              ? s.caseTheft
              : casePreset === 'inheritance-case'
              ? s.caseInheritance
              : s.caseContract}
          </text>
          <text x={14} y={18} textAnchor="middle" fontSize="7.8" fill="var(--ink-2)">
            {s.noUniversalCode}
          </text>
          <text x={14} y={32} textAnchor="middle" fontSize="7.8" fill="var(--ink-2)">
            {s.majallaParenthetical}
          </text>
        </ActorGroup>
      </ActorGroup>
    </g>
  );
};
