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

// The pose of the first preview the owner chose: two tiles side by side, leaning apart, that knock together.
const L = 'translate(9.6 22) rotate(-6)';
const R = 'translate(30.4 22) rotate(6)';
const TILE = { x: -9, y: -9, width: 18, height: 18, rx: 6.5 };
const PLUM = '#3A2E3F';
const HALO_ALWAYS: CSSProperties = { fill: '#FFF7E8', stroke: '#FFF7E8' };
const HALO_THEME: CSSProperties = { fill: 'var(--art-halo, transparent)', stroke: 'var(--art-halo, transparent)' };

/** Dot eyes and a small smile, the same on both tiles. */
const IdleFace = () => (
  <>
    <circle cx="-3.5" cy="-1" r="1.35" fill={PLUM} />
    <circle cx="3.5" cy="-1" r="1.35" fill={PLUM} />
    <path d="M-2.3 3 q2.3 2.3 4.6 0" fill="none" stroke={PLUM} strokeWidth="1.8" strokeLinecap="round" />
  </>
);

/** Closed happy eyes, blush and a wide smile. */
const HappyFace = () => (
  <>
    <ellipse cx="-5.8" cy="3.2" rx="1.6" ry="1.1" fill="#FF9FA8" />
    <ellipse cx="5.8" cy="3.2" rx="1.6" ry="1.1" fill="#FF9FA8" />
    <path d="M-5.4 -0.2 q1.9 -3 3.8 0 M1.6 -0.2 q1.9 -3 3.8 0 M-2.8 2.6 q2.8 3.2 5.6 0" fill="none" stroke={PLUM} strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" />
  </>
);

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
      <g strokeWidth="5.2" strokeLinejoin="round" style={halo ? HALO_ALWAYS : HALO_THEME}>
        <g transform="translate(1.5 1.8)"><Tiles /></g>
        <g fill="none"><Tiles fillLeft="none" fillRight="none" /></g>
      </g>
      <g transform="translate(1.5 1.8)" fill={PLUM}><Tiles /></g>
      <Tiles fillLeft="#3F9E8F" fillRight="#E0603F" />
      <g clipPath={`url(#${clipId})`}><g className="tr" transform={R}><rect {...TILE} fill="#A58BF0" /></g></g>
      <g fill="none" stroke={PLUM} strokeWidth="2.3" strokeLinejoin="round"><Tiles /></g>
      <g className="faces-idle">
        <g className="tl" transform={L}><IdleFace /></g>
        <g className="tr" transform={R}><IdleFace /></g>
      </g>
      <g className="faces-happy" opacity="0">
        <g className="tl" transform={L}><HappyFace /></g>
        <g className="tr" transform={R}><HappyFace /></g>
      </g>
    </svg>
  );
}
