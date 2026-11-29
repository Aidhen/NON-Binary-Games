// A corner of a grid with a few 0s and 1s in it: enough to say "Takuzu" at the size of a box.
// The 0s are mint tiles with teal ink, the 1s sand tiles with brown ink, so the two digits differ by more than their shape.
const CELLS = ['0', '1', '', '1', '', '0', '', '0', '1'];
const TINT = {
  '0': 'bg-[var(--takuzu-zero-bg)] text-[var(--takuzu-zero-ink)]',
  '1': 'bg-[var(--takuzu-one-bg)] text-[var(--takuzu-one-ink)]',
  '': 'bg-[var(--paper)] text-[var(--title-text)]',
} as const;

export function TakuzuCover() {
  return (
    <span className="absolute inset-0 flex items-center justify-center rounded-[inherit] bg-[var(--lid-takuzu)] shadow-[inset_0_0_0_2.5px_#3A2E3F]">
      <span className="grid grid-cols-3 gap-1">
        {CELLS.map((digit, i) => (
          <span key={i} className={`flex size-6 items-center justify-center rounded-[5px] text-sm font-extrabold leading-none ${TINT[digit as keyof typeof TINT]}`}>
            {digit}
          </span>
        ))}
      </span>
    </span>
  );
}
