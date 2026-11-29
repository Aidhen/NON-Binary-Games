import { afterEach, describe, expect, it, vi } from 'vitest';
import { generateTakuzu, getTakuzuLevel } from './generator';
import { solveTakuzuByDeduction } from './solver';

afterEach(() => vi.restoreAllMocks());

const givens = (grid: number[][]) => grid.flat().filter((value) => value !== 0).length;

describe('generateTakuzu, against the clock', () => {
  it('stops emptying cells when the time is up, and the board it gives is still solved by deduction', () => {
    // The first reading sets the deadline, every one after is long past it: not a single cell is emptied.
    const now = vi.spyOn(Date, 'now').mockReturnValue(10_000);
    now.mockReturnValueOnce(0);

    const board = generateTakuzu('expert');

    expect(givens(board.initial)).toBe(board.size * board.size);
    expect(solveTakuzuByDeduction(board.initial)).toEqual(board.solution);
  });

  it('reaches the given cells of its level while there is time', () => {
    vi.spyOn(Date, 'now').mockReturnValue(0);

    const board = generateTakuzu('expert');

    expect(givens(board.initial)).toBe(getTakuzuLevel('expert').clues);
  });
});
