import React from 'react';

interface ActorGroupProps {
  id: string;
  x?: number;
  y?: number;
  visible?: boolean;
  dimmed?: boolean;
  focused?: boolean;
  haloRadius?: number;
  onClick?: () => void;
  children: React.ReactNode;
}

export const ActorGroup: React.FC<ActorGroupProps> = ({
  id,
  x = 0,
  y = 0,
  visible = true,
  dimmed = false,
  focused = false,
  haloRadius = 38,
  onClick,
  children,
}) => {
  const classes = [
    'mizan-actor',
    !visible ? 'is-hidden' : '',
    dimmed ? 'is-dimmed' : '',
    focused ? 'is-focused' : '',
  ]
    .filter(Boolean)
    .join(' ');

  return (
    <g
      data-actor={id}
      className={classes}
      style={{
        transform: `translate(${x.toFixed(1)}px, ${y.toFixed(1)}px)`,
        cursor: onClick ? 'pointer' : undefined,
      }}
      onClick={onClick}
    >
      <ellipse
        className="actor-halo"
        cx={0}
        cy={6}
        rx={haloRadius}
        ry={haloRadius * 0.56}
        fill="none"
        stroke="var(--accent)"
        strokeWidth={2.5}
        strokeDasharray="5 4"
      />
      {children}
    </g>
  );
};
