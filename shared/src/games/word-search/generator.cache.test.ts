import { describe, expect, it, vi } from 'vitest';
import { DIFFICULTIES } from '../sudoku/types';
import { generateWordSearch } from './generator';
import { buildPackTable } from './packer';

// The real builder, watched: the test counts how often a table is built, not what is in it.
vi.mock('./packer', async (importOriginal) => {
  const actual = await importOriginal<typeof import('./packer')>();
  return { ...actual, buildPackTable: vi.fn(actual.buildPackTable) };
});

// Its own list, so that no other test has filled the cache for it.
const FORBIDDEN = ['QX', 'JZ', 'VK'];

describe('the tables of the Word Search', () => {
  it('are built once for the same list of forbidden words, and built again for a new array with the same content', () => {
    const built = vi.mocked(buildPackTable);
    const level = DIFFICULTIES[0];
    built.mockClear();
    generateWordSearch(level, 'en', FORBIDDEN);
    generateWordSearch(level, 'en', FORBIDDEN);
    expect(built).toHaveBeenCalledTimes(1);
    // The key is the array, not its words: this is why the server must pass the same constant every time.
    generateWordSearch(level, 'en', [...FORBIDDEN]);
    expect(built).toHaveBeenCalledTimes(2);
  });
});
