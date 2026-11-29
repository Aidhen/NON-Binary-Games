// A corner of a field with a few numbers and a flag: enough to say "Flower Field" at the size of a box.
import { FlagArt } from '@nbg/art';

const FLAG = 'flag';
// Each cell named by its place, so that React does not key them by index.
const CELLS = ['1', '', '', '1', '2', '1', FLAG, '', ''].map((value, i) => ({ value, id: `r${Math.floor(i / 3)}c${i % 3}` }));

export function FlowerFieldCover() {
  return (
    <span className="absolute inset-0 flex items-center justify-center rounded-[inherit] bg-[var(--lid-flower-field)] shadow-[inset_0_0_0_2.5px_#3A2E3F]">
      <span className="grid grid-cols-3 gap-1">
        {CELLS.map(({ value, id }) => (
          <span
            key={id}
            className="flex size-6 items-center justify-center rounded-[5px] bg-[var(--paper)] text-sm font-extrabold leading-none text-[var(--title-text)]"
          >
            {value === FLAG ? <FlagArt className="size-[75%] shrink-0" /> : value}
          </span>
        ))}
      </span>
    </span>
  );
}
