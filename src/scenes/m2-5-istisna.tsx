import React, { useEffect } from 'react';
import type { SceneProps } from '../types/types';
import { ActorGroup } from '../engine/ActorPool';
import { useSceneStrings } from '../i18n/scenes';
import { arcPath, boxFaces } from '../lib/iso';
import { CoinStackGlyph, IsoPlatform, PersonGlyph, ShopGlyph } from './shared/glyphs';

// Metaphor: Building rising floor-by-floor as staged milestone payments flow to the builder.

export const M2_5_IstisnaScene: React.FC<SceneProps> = ({
  step,
  interaction,
  onCamera,
}) => {
  const s = useSceneStrings('m2_5');

  useEffect(() => {
    onCamera({ x: -275, y: -175, w: 550, h: 340 });
  }, [onCamera]);

  const focus = step.focus ?? [];
  const milestones = Number(interaction.milestones ?? 2);
  const payMode = String(interaction.payMode ?? 'staged');
  const isUpfront = payMode === 'upfront';
  const paidPct = isUpfront ? 100 : milestones * 25;

  return (
    <g>
      {/* Client */}
      <ActorGroup id="buyer" x={-180} y={24} focused={focus.includes('buyer')} haloRadius={44}>
        <IsoPlatform w={2.1} d={2.1} s={26} label={s.client} />
        <g transform="translate(0, -14)">
          <PersonGlyph shirt="#3B6E8C" />
        </g>
      </ActorGroup>

      {/* Builder */}
      <ActorGroup id="builder" x={180} y={24} focused={focus.includes('builder')} haloRadius={46}>
        <IsoPlatform w={2.2} d={2.2} s={26} label={s.builder} />
        <g transform="translate(0, -14)">
          <ShopGlyph color="#B7791F" awning="#0F766E" />
        </g>
      </ActorGroup>

      {/* Building Under Construction */}
      <ActorGroup id="site" x={0} y={10} focused={focus.includes('site')} haloRadius={72}>
        <IsoPlatform w={3.0} d={2.6} s={30} label={s.progressFloors(milestones)} />
        {[0, 1, 2, 3].map((floorIdx) => {
          const built = floorIdx < milestones;
          const faces = boxFaces(-0.95, -0.85, 0.25 + floorIdx * 0.55, 1.9, 1.7, 0.5, 28);
          return (
            <g
              key={floorIdx}
              opacity={built ? 1 : 0.22}
              style={{ transition: 'opacity 300ms ease' }}
            >
              <polygon
                points={faces.left}
                fill={built ? '#4D7C78' : 'var(--surface-2)'}
                stroke="var(--iso-stroke)"
                strokeWidth={1}
              />
              <polygon
                points={faces.right}
                fill={built ? '#3B635F' : 'var(--surface-2)'}
                stroke="var(--iso-stroke)"
                strokeWidth={1}
              />
              <polygon
                points={faces.top}
                fill={built ? '#6FA39E' : 'var(--surface)'}
                stroke="var(--iso-stroke)"
                strokeWidth={1}
                strokeDasharray={built ? undefined : '3 3'}
              />
            </g>
          );
        })}
      </ActorGroup>

      {/* Milestone payment flow */}
      <path
        d={arcPath({ x: -140, y: 12 }, { x: 140, y: 12 }, -50)}
        fill="none"
        stroke={isUpfront ? 'var(--gold)' : 'var(--accent)'}
        strokeWidth={2.2}
        className="mizan-flow-path"
        markerEnd={isUpfront ? 'url(#arrow-gold)' : 'url(#arrow-accent)'}
      />

      <ActorGroup id="milestones" x={0} y={118} focused={focus.includes('milestones')} haloRadius={64}>
        <rect x={-230} y={-24} width={460} height={48} rx={10} fill="var(--surface-2)" stroke="var(--line)" />
        <g transform="translate(-192, 4)">
          <CoinStackGlyph count={Math.max(1, Math.round(paidPct / 18))} />
        </g>
        <text x={-158} y={-5} fontSize="9.5" fontWeight="700" fill="var(--ink-2)">
          {s.paymentReleased(paidPct, isUpfront)}
        </text>
        <text x={-158} y={12} fontSize="9.5" fill={isUpfront && milestones < 4 ? 'var(--gold)' : 'var(--ok)'}>
          {isUpfront && milestones < 4 ? s.upfrontWarning(100 - milestones * 25) : s.stagedNote}
        </text>
      </ActorGroup>
    </g>
  );
};
