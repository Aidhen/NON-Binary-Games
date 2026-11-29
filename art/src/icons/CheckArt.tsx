import { HALO } from '../halo';

const TICK = 'M10 21 L17 28 L30 12';
const ROUND = { fill: 'none', strokeLinecap: 'round', strokeLinejoin: 'round' } as const;

/** A cream tick with a plum outline: the color a player has. */
export function CheckArt({ className }: Readonly<{ className?: string }>) {
  return (
    <svg aria-hidden="true" viewBox="0 0 40 40" className={className}>
      <path d={TICK} {...ROUND} style={{ stroke: HALO.stroke }} strokeWidth="11" />
      <path d={TICK} {...ROUND} stroke="#3A2E3F" strokeWidth="8" />
      <path d={TICK} {...ROUND} stroke="#FFF7E8" strokeWidth="3.8" />
    </svg>
  );
}
