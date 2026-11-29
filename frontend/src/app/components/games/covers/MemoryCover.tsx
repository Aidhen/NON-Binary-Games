// A 3x3 of cards on the lid, like the other boxes: seven face down and one matched pair face up in opposite corners.
// Drawn plainly, as in the preview the owner chose (M1): at the size of a box the real card backs read as stripes.
const CARDS = (['star', 'back', 'back', 'back', 'back', 'back', 'back', 'back', 'star'] as const).map((card, i) => ({ card, id: `r${Math.floor(i / 3)}c${i % 3}` }));
const PLUM = '#3A2E3F';

const Back = () => (
  <svg aria-hidden="true" viewBox="0 0 24 24" className="block size-6">
    <rect width="24" height="24" rx="5" fill={PLUM} />
    <rect x="3.5" y="3.5" width="17" height="17" rx="3" fill="none" stroke="#F2788F" strokeWidth="1.6" />
    <path d="M12 7.5 L16 12 L12 16.5 L8 12Z" fill="#FFFDF7" stroke="#2b2140" strokeWidth="1" strokeLinejoin="round" />
  </svg>
);

// The pair has a yellow ring, as a found pair has on the table.
const Star = () => (
  <span className="flex size-6 items-center justify-center rounded-[5px] bg-[#FFFDF7] shadow-[0_0_0_2px_#F2B544]">
    <svg aria-hidden="true" viewBox="0 0 40 40" className="size-[18px]">
      <path d="M20 5 Q22 14 35 20 Q22 26 20 35 Q18 26 5 20 Q18 14 20 5Z" fill="#F2B544" stroke={PLUM} strokeWidth="3" strokeLinejoin="round" />
    </svg>
  </span>
);

export function MemoryCover() {
  return (
    <span className="absolute inset-0 flex items-center justify-center rounded-[inherit] bg-[var(--lid-memory)] shadow-[inset_0_0_0_2.5px_#3A2E3F]">
      <span className="grid grid-cols-3 gap-1">
        {CARDS.map(({ card, id }) => (card === 'star' ? <Star key={id} /> : <Back key={id} />))}
      </span>
    </span>
  );
}
