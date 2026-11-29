// A corner of a field with a few numbers and a flag: enough to say "Flower Field" at the size of a box.
import { FlagArt } from '@nbg/art';

const FLAG = 'flag';
const CELLS = ['1', '', '', '1', '2', '1', FLAG, '', ''];

export function FlowerFieldCover() {
  return (
    <span className="absolute inset-0 flex items-center justify-center rounded-[inherit] bg-[var(--lid-flower-field)] shadow-[inset_0_0_0_2.5px_#3A2E3F]">
      <span className="grid grid-cols-3 gap-1">
        {CELLS.map((cell, i) => (
          <span
            key={i}
            className="flex size-6 items-center justify-center rounded-[5px] bg-[var(--paper)] text-sm font-extrabold leading-none text-[var(--title-text)]"
          >
            {cell === FLAG ? <FlagArt className="size-[110%] shrink-0" /> : cell}
          </span>
        ))}
      </span>
    </span>
  );
}
