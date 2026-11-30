import { describe, expect, it } from 'vitest';
import { DIFFICULTIES, EMOTES } from '@nbg/shared';
import { en } from './en';
import { it as italian } from './it';
import { fr as french } from './fr';

describe('the names of the difficulty levels', () => {
  it.each([['English', en], ['Italian', italian], ['French', french]])('exist for every level, in %s', (_language, dictionary) => {
    for (const level of DIFFICULTIES) {
      expect(dictionary.sudoku[level], level).toBeTruthy();
      expect(dictionary.sudoku[level]).not.toContain('sudoku.');
    }
  });

  it('are different from each other, so that two buttons never read the same', () => {
    for (const dictionary of [en, italian, french]) {
      const names = DIFFICULTIES.map((level) => dictionary.sudoku[level]);
      expect(new Set(names).size).toBe(DIFFICULTIES.length);
    }
  });
});

// Every key of a dictionary, as the path the pages ask for ("home.create").
const pathsOf = (dictionary: object, prefix = ''): string[] => Object.entries(dictionary).flatMap(([key, value]) =>
  typeof value === 'string' ? [`${prefix}${key}`] : pathsOf(value as object, `${prefix}${key}.`));

describe('the dictionaries', () => {
  it.each([['Italian', italian], ['French', french]])('have the same keys in %s as in English, so that no page falls back to the name of a key', (_language, dictionary) => {
    expect(pathsOf(dictionary).sort()).toEqual(pathsOf(en).sort());
  });

  // A sentence with a name that is missing, or one that is not in English, would show a hole or a stray word in the page.
  it.each([['Italian', italian], ['French', french]])('keep the same {placeholders} as English in every sentence, in %s', (_language, dictionary) => {
    const lookUp = (source: object, path: string) => path.split('.').reduce<unknown>((current, part) => (current as Record<string, unknown>)[part], source) as string;
    const holes = (text: string) => (text.match(/\{\w+\}/g) ?? []).sort();
    for (const path of pathsOf(en)) expect(holes(lookUp(dictionary, path)), path).toEqual(holes(lookUp(en, path)));
  });

  it.each([['English', en], ['Italian', italian], ['French', french]])('have no empty sentence, in %s', (_language, dictionary) => {
    const lookUp = (path: string) => path.split('.').reduce<unknown>((current, part) => (current as Record<string, unknown>)[part], dictionary);
    for (const path of pathsOf(dictionary)) {
      expect((lookUp(path) as string).trim(), path).not.toBe('');
    }
  });
});

describe('the names of the emotes', () => {
  it.each([['English', en], ['Italian', italian], ['French', french]])('exist for every emote, in %s', (_language, dictionary) => {
    const names = dictionary.emotes.names as Record<string, string>;
    for (const emote of EMOTES) expect(names[emote], emote).toBeTruthy();
    expect(Object.keys(names).sort()).toEqual([...EMOTES].sort());
  });
});

describe('the Flower Field copy', () => {
  it.each([['English', en], ['Italian', italian], ['French', french]])('talks about bees and not mines, in %s', (_language, dictionary) => {
    // Only what players read: the keys keep the old identifiers (flowerField.mine), like the code does.
    const values = (node: unknown): string[] => (typeof node === 'string' ? [node] : Object.values(node as object).flatMap(values));
    const text = values([dictionary.flowerField, dictionary.gamesPage.flowerField]).join(' ').toLowerCase();
    expect(text).not.toMatch(/\bmin[ae]s?\b/);
  });
});
