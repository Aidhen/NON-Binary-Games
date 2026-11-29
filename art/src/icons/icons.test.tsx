import { render } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { CheckArt } from './CheckArt';
import { FlagArt } from './FlagArt';
import { PencilArt } from './PencilArt';
import { TilesArt } from './TilesArt';

describe('icon drawings', () => {
  it.each([['pencil', PencilArt], ['flag', FlagArt], ['check', CheckArt], ['tiles', TilesArt]] as const)('%s is decoration', (_name, Art) => {
    const { container } = render(<Art />);

    expect(container.querySelector('svg')).toHaveAttribute('aria-hidden', 'true');
  });

  it('tiles rest until told to bump, and pick the speed', () => {
    const { container, rerender } = render(<TilesArt />);
    const svg = () => container.querySelector('svg')!;

    expect(svg()).toHaveClass('nbg-tiles', 'is-snappy');
    expect(svg()).not.toHaveClass('is-go');

    rerender(<TilesArt motion="soft" go />);
    expect(svg()).toHaveClass('is-soft', 'is-go');
  });

  it('gives each pair of tiles its own clip, so that one does not cut the other', () => {
    const { container } = render(<><TilesArt /><TilesArt /></>);

    const ids = [...container.querySelectorAll('clipPath')].map((clip) => clip.id);
    expect(new Set(ids).size).toBe(2);
    for (const [index, group] of [...container.querySelectorAll('g[clip-path]')].entries()) {
      expect(group.getAttribute('clip-path')).toBe(`url(#${ids[index]})`);
    }
  });
});
