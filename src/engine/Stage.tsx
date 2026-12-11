import React, { useEffect, useRef, useState } from 'react';
import type { ViewBox } from '../types/types';

interface StageProps {
  title: string;
  alt: string;
  viewBox: ViewBox;
  reducedMotion: boolean;
  children: React.ReactNode;
}

function easeOutCubic(t: number): number {
  return 1 - Math.pow(1 - t, 3);
}

export const Stage: React.FC<StageProps> = ({
  title,
  alt,
  viewBox,
  reducedMotion,
  children,
}) => {
  const [animatedVb, setAnimatedVb] = useState<ViewBox>(viewBox);
  const currentRef = useRef<ViewBox>(viewBox);
  const rafRef = useRef<number | null>(null);

  useEffect(() => {
    const from = currentRef.current;
    const to = viewBox;

    if (
      reducedMotion ||
      (Math.abs(from.x - to.x) < 0.5 &&
        Math.abs(from.y - to.y) < 0.5 &&
        Math.abs(from.w - to.w) < 0.5 &&
        Math.abs(from.h - to.h) < 0.5)
    ) {
      currentRef.current = to;
      setAnimatedVb(to);
      return;
    }

    if (rafRef.current !== null) {
      cancelAnimationFrame(rafRef.current);
    }

    const duration = 450;
    const start = performance.now();

    const tick = (now: number) => {
      const elapsed = now - start;
      const rawT = Math.min(1, elapsed / duration);
      const t = easeOutCubic(rawT);
      const next: ViewBox = {
        x: from.x + (to.x - from.x) * t,
        y: from.y + (to.y - from.y) * t,
        w: from.w + (to.w - from.w) * t,
        h: from.h + (to.h - from.h) * t,
      };
      currentRef.current = next;
      setAnimatedVb(next);
      if (rawT < 1) {
        rafRef.current = requestAnimationFrame(tick);
      } else {
        rafRef.current = null;
      }
    };

    rafRef.current = requestAnimationFrame(tick);
    return () => {
      if (rafRef.current !== null) {
        cancelAnimationFrame(rafRef.current);
      }
    };
  }, [viewBox.x, viewBox.y, viewBox.w, viewBox.h, reducedMotion]);

  const vbStr = `${animatedVb.x.toFixed(1)} ${animatedVb.y.toFixed(1)} ${animatedVb.w.toFixed(1)} ${animatedVb.h.toFixed(1)}`;

  return (
    <div className="relative w-full h-full min-h-[260px] md:min-h-[420px] rounded-[14px] border border-[var(--line)] bg-[var(--surface)] overflow-hidden shadow-[var(--shadow-card)] flex items-center justify-center">
      <svg
        className="mizan-stage"
        viewBox={vbStr}
        preserveAspectRatio="xMidYMid meet"
        role="img"
        aria-labelledby="stage-svg-title stage-svg-desc"
      >
        <title id="stage-svg-title">{title}</title>
        <desc id="stage-svg-desc">{alt}</desc>
        <defs>
          <filter id="mizan-soft-shadow" x="-20%" y="-20%" width="140%" height="140%">
            <feGaussianBlur in="SourceAlpha" stdDeviation="2.5" />
            <feOffset dx="0" dy="3" result="offsetblur" />
            <feComponentTransfer>
              <feFuncA type="linear" slope="0.16" />
            </feComponentTransfer>
            <feMerge>
              <feMergeNode />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>

          <pattern id="hatch-restricted" width="8" height="8" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
            <line x1="0" y1="0" x2="0" y2="8" stroke="var(--rose)" strokeWidth="2" strokeOpacity="0.35" />
          </pattern>

          <pattern id="hatch-fog" width="10" height="10" patternUnits="userSpaceOnUse" patternTransform="rotate(-30)">
            <line x1="0" y1="0" x2="0" y2="10" stroke="var(--ink-2)" strokeWidth="1.5" strokeOpacity="0.25" />
          </pattern>

          <pattern id="hatch-gold" width="8" height="8" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
            <line x1="0" y1="0" x2="0" y2="8" stroke="var(--gold)" strokeWidth="1.8" strokeOpacity="0.3" />
          </pattern>

          <marker id="arrow-accent" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
            <path d="M 1 2 L 8 5 L 1 8 z" fill="var(--accent)" />
          </marker>
          <marker id="arrow-gold" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
            <path d="M 1 2 L 8 5 L 1 8 z" fill="var(--gold)" />
          </marker>
          <marker id="arrow-rose" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
            <path d="M 1 2 L 8 5 L 1 8 z" fill="var(--rose)" />
          </marker>
          <marker id="arrow-ink" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
            <path d="M 1 2 L 8 5 L 1 8 z" fill="var(--ink-2)" />
          </marker>
        </defs>
        {children}
      </svg>
    </div>
  );
};
