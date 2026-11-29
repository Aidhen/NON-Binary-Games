import { useId } from 'react';
import type { CSSProperties } from 'react';

interface TilesArtProps {
  /** How the tiles bump when `go` is on: a quick knock (a button) or a slow, soft one (a card that appears). */
  motion?: 'snappy' | 'soft';
  /** Starts the bump. The happy faces stay while it is on; off, the tiles rest with the idle faces. Nothing moves by itself. */
  go?: boolean;
  /** The cream halo is always on, for a plum button where the theme would not give it. */
  halo?: boolean;
  className?: string;
}

const L = 'translate(14.1 21.5) rotate(-5)';
const R = 'translate(25.9 21.5) rotate(5)';
const TILE = { x: -9.5, y: -9.5, width: 19, height: 19, rx: 6.5 };
const PLUM = '#3A2E3F';
const FACE = { fill: 'none', stroke: PLUM, strokeLinecap: 'round', strokeLinejoin: 'round', strokeWidth: 1.7 } as const;
const HALO_ALWAYS: CSSProperties = { fill: '#FFF7E8', stroke: '#FFF7E8' };
const HALO_THEME: CSSProperties = { fill: 'var(--art-halo, transparent)', stroke: 'var(--art-halo, transparent)' };

/** Both tiles of one layer; the classes are what the animation moves (see globals.css). */
const Tiles = ({ fillLeft, fillRight }: Readonly<{ fillLeft?: string; fillRight?: string }>) => (
  <>
    <g className="tl" transform={L}><rect {...TILE} fill={fillLeft} /></g>
    <g className="tr" transform={R}><rect {...TILE} fill={fillRight} /></g>
  </>
);

/**
 * The two tiles of the logo, bumping into each other happily. The animation lives in globals.css and moves
 * only transform and opacity; with reduced motion the tiles touch and smile, without moving.
 */
export function TilesArt({ motion = 'snappy', go = false, halo = false, className }: Readonly<TilesArtProps>) {
  const clipId = useId();
  const classes = ['nbg-tiles', motion === 'soft' ? 'is-soft' : 'is-snappy', go ? 'is-go' : '', className].filter(Boolean).join(' ');

  return (
    <svg aria-hidden="true" viewBox="0 0 40 40" className={classes}>
      <defs>
        <clipPath id={clipId}><rect className="tl" {...TILE} transform={L} /></clipPath>
      </defs>
      <g strokeWidth="4.9" strokeLinejoin="round" style={halo ? HALO_ALWAYS : HALO_THEME}>
        <g transform="translate(1.5 1.8)"><Tiles /></g>
        <g fill="none"><Tiles fillLeft="none" fillRight="none" /></g>
      </g>
      <g transform="translate(1.5 1.8)" fill={PLUM}><Tiles /></g>
      <Tiles fillLeft="#3F9E8F" fillRight="#E0603F" />
      <g clipPath={`url(#${clipId})`}><g className="tr" transform={R}><rect {...TILE} fill="#A58BF0" /></g></g>
      <g fill="none" stroke={PLUM} strokeWidth="2.3" strokeLinejoin="round"><Tiles /></g>
      <g className="faces-idle">
        <g className="tl" transform={L}>
          <path d="M-7.9 -1 q1.4 -2 2.8 0 M-2.5 -1 q1.4 -2 2.8 0" {...FACE} />
          <path d="M-6 2.6 q2.2 2.2 4.4 0" {...FACE} />
        </g>
        <g className="tr" transform={R}>
          <circle cx="1.1" cy="-1.2" r="1.3" fill={PLUM} />
          <circle cx="6.5" cy="-1.2" r="1.3" fill={PLUM} />
          <path d="M1.6 2.6 q2.2 2.2 4.4 0" {...FACE} />
        </g>
      </g>
      <g className="faces-happy" opacity="0">
        <g className="tl" transform={L}>
          <ellipse cx="-7.4" cy="3" rx="1.1" ry="0.85" fill="#FF9FA8" />
          <ellipse cx="-0.2" cy="3" rx="1.1" ry="0.85" fill="#FF9FA8" />
          <path d="M-7.9 -0.4 q1.4 -2.6 2.8 0 M-2.5 -0.4 q1.4 -2.6 2.8 0" {...FACE} />
          <path d="M-6.2 2 Q-3.8 6.2 -1.4 2 Z" fill={PLUM} stroke={PLUM} strokeWidth="1.2" strokeLinejoin="round" />
        </g>
        <g className="tr" transform={R}>
          <ellipse cx="0.2" cy="3" rx="1.1" ry="0.85" fill="#FF9FA8" />
          <ellipse cx="7.4" cy="3" rx="1.1" ry="0.85" fill="#FF9FA8" />
          <path d="M-0.3 -0.4 q1.4 -2.6 2.8 0 M5.1 -0.4 q1.4 -2.6 2.8 0" {...FACE} />
          <path d="M1.4 2 Q3.8 6.2 6.2 2 Z" fill={PLUM} stroke={PLUM} strokeWidth="1.2" strokeLinejoin="round" />
        </g>
      </g>
    </svg>
  );
}
