import { HALO } from '../halo';

// The owner's pick (B, without the foot): a small waving cloth on a plain pole.
const CLOTH = 'M14 8 Q20.5 4.5 25.5 8 Q31 11.5 35 8 L35 20 Q31 23.5 25.5 20 Q20.5 16.5 14 20Z';
const POLE = 'M14 7 L14 33';
const ROUND = { strokeLinejoin: 'round', strokeLinecap: 'round' } as const;

/**
 * A flag on a Flower Field cell that somebody thinks hides a bee. On the board the cloth takes the colour of the
 * player who put it there (pass `currentColor` and a text colour); elsewhere it is coral.
 */
export function FlagArt({ className, cloth = '#E0603F' }: Readonly<{ className?: string; cloth?: string }>) {
  return (
    <svg aria-hidden="true" viewBox="0 0 40 40" className={className}>
      <path d={POLE} fill="none" strokeWidth="5" {...ROUND} style={{ stroke: HALO.stroke }} />
      <path d={CLOTH} strokeWidth="4.8" {...ROUND} style={HALO} />
      <g transform="translate(1.5 1.8)"><path d={CLOTH} fill="#3A2E3F" stroke="#3A2E3F" strokeWidth="2.4" {...ROUND} /></g>
      <path d={POLE} fill="none" stroke="#3A2E3F" strokeWidth="2.6" {...ROUND} />
      <path d={CLOTH} fill={cloth} stroke="#3A2E3F" strokeWidth="2.4" {...ROUND} />
    </svg>
  );
}
