import { HALO } from '../halo';

const CLOTH = 'M13 7 Q23 4 31 8.5 Q33 9.7 31 11 Q23 16.5 13 15Z';
const GRASS = 'M6 35 Q8 29 11 33 Q13 27 15.5 33 Q18 29 20 35Z';
const POLE = 'M13 6 L13 33';
const ROUND = { strokeLinejoin: 'round', strokeLinecap: 'round' } as const;

/** A coral flag in a tuft of grass: a cell of Flower Field that somebody thinks hides a bee. */
export function FlagArt({ className }: Readonly<{ className?: string }>) {
  return (
    <svg aria-hidden="true" viewBox="0 0 40 40" className={className}>
      <path d={POLE} fill="none" strokeWidth="5" {...ROUND} style={{ stroke: HALO.stroke }} />
      <path d={CLOTH} strokeWidth="4.8" {...ROUND} style={HALO} />
      <path d={GRASS} strokeWidth="4.6" {...ROUND} style={HALO} />
      <g transform="translate(1.5 1.8)"><path d={CLOTH} fill="#3A2E3F" stroke="#3A2E3F" strokeWidth="2.4" {...ROUND} /></g>
      <path d={POLE} fill="none" stroke="#3A2E3F" strokeWidth="2.6" {...ROUND} />
      <path d={CLOTH} fill="#E0603F" stroke="#3A2E3F" strokeWidth="2.4" {...ROUND} />
      <path d={GRASS} fill="#3F9E8F" stroke="#3A2E3F" strokeWidth="2.2" {...ROUND} />
    </svg>
  );
}
