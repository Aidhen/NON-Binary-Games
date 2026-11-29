import { MemoryCardArt } from '@nbg/art';

// A 3x3 of cards on the lid, like the other boxes: seven face down and one matched pair (The Star, face 18, index 17)
// face up in opposite corners. The cards are the real MemoryCardArt, 24 px wide (the drawings are 3:4, so 32 px tall):
// the cover cannot drift from the game. The pair has a yellow ring, as a found pair has on the table.
const CARDS = ['star', 'back', 'back', 'back', 'back', 'back', 'back', 'back', 'star'] as const;

export function MemoryCover() {
  return (
    <span className="absolute inset-0 flex items-center justify-center rounded-[inherit] bg-[var(--lid-memory)] shadow-[inset_0_0_0_2.5px_#3A2E3F]">
      <span className="grid grid-cols-3 gap-1">
        {CARDS.map((card, i) => (
          <span key={i} className={card === 'star' ? 'rounded-[5px] shadow-[0_0_0_1.5px_#F2B544]' : ''}>
            <MemoryCardArt face={card === 'star' ? 17 : 'back'} size={24} className="block" />
          </span>
        ))}
      </span>
    </span>
  );
}
