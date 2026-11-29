import { HALO } from '../halo';

const TIP = 'M28.5 5.5 Q31 3 33.5 5.5 L35 7 Q37.5 9.5 35 12 L32.5 14.5 L25.5 7.5Z';
const BODY = 'M25.5 7.5 L32.5 14.5 L14 33 L7 26Z';
const POINT = 'M7 26 L14 33 L5.5 35 Q4 35.2 4.5 33.7Z';
const ROUND = { strokeLinejoin: 'round', strokeLinecap: 'round' } as const;

/** A yellow pencil with a blush eraser: the notes of Sudoku. */
export function PencilArt({ className }: Readonly<{ className?: string }>) {
  return (
    <svg aria-hidden="true" viewBox="0 0 40 40" className={className}>
      <g {...ROUND} style={HALO}>
        <path d={TIP} strokeWidth="4.8" />
        <path d={BODY} strokeWidth="4.8" />
        <path d={POINT} strokeWidth="4.6" />
      </g>
      <g transform="translate(1.5 1.8)" fill="#3A2E3F" stroke="#3A2E3F" strokeWidth="2.4" {...ROUND}>
        <path d={TIP} />
        <path d={BODY} />
      </g>
      <g stroke="#3A2E3F" strokeWidth="2.4" {...ROUND}>
        <path d={TIP} fill="#FF9FA8" />
        <path d={BODY} fill="#F2B544" />
        <path d={POINT} fill="#FFF7E8" strokeWidth="2.2" />
      </g>
      <path d="M26.5 8.6 L31.4 13.5" stroke="#3A2E3F" strokeWidth="2.2" strokeLinecap="round" />
    </svg>
  );
}
