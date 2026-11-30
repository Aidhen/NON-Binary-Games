import { describe, expect, it } from 'vitest';
import { PLAYER_ANIMALS, PLAYER_COLORS } from '@nbg/shared';
import { en } from '@/locales/en';
import { it as italian } from '@/locales/it';
import { fr as french } from '@/locales/fr';
import type { Translations } from '@/locales/en';
import { ANIMAL_ART_IDS } from '@nbg/art';
import { animalArtId, playerName } from './playerNames';

/** Looks a path up in a dictionary the way the translation context does. */
const translatorOf = (dictionary: Translations) => (path: string): string =>
  path.split('.').reduce<unknown>((value, key) => (value as Record<string, unknown> | undefined)?.[key], dictionary) as string;

const english = translatorOf(en);
const italiano = translatorOf(italian);
const francais = translatorOf(french);

describe('playerName', () => {
  it('puts the color before the animal in English', () => {
    expect(playerName(english, { animal: 'koala', color: 'red' })).toBe('Red Koala');
    expect(playerName(english, { animal: 'fox', color: 'teal' })).toBe('Teal Fox');
  });

  it('puts the color after the animal in Italian and makes it agree with it', () => {
    expect(playerName(italiano, { animal: 'koala', color: 'red' })).toBe('Koala Rosso');
    expect(playerName(italiano, { animal: 'fox', color: 'red' })).toBe('Volpe Rossa');
    expect(playerName(italiano, { animal: 'octopus', color: 'pink' })).toBe('Polpo Rosa');
    expect(playerName(italiano, { animal: 'owl', color: 'green' })).toBe('Gufo Verde');
  });

  it.each([['English', english], ['Italian', italiano], ['French', francais]])('gives every animal with every color a name of its own in %s', (_language, t) => {
    const names = PLAYER_ANIMALS.flatMap((animal) => PLAYER_COLORS.map((color) => playerName(t, { animal, color })));

    expect(new Set(names).size).toBe(PLAYER_ANIMALS.length * PLAYER_COLORS.length);
    for (const name of names) {
      expect(name).not.toMatch(/[{}]/);
      expect(name).not.toContain('players.');
      expect(name.trim()).toBe(name);
    }
  });

  it('puts the color after the animal in French, and makes it agree with it', () => {
    expect(playerName(francais, { animal: 'fox', color: 'red' })).toBe('Renard Rouge');
    expect(playerName(francais, { animal: 'octopus', color: 'green' })).toBe('Poulpe Vert');
    expect(playerName(francais, { animal: 'unicorn', color: 'red' })).toBe('Quelqu\'un');
  });

  it('leaves the color out for a color it does not know, and names someone for an animal it does not know', () => {
    expect(playerName(english, { animal: 'fox', color: 'gold' })).toBe('Fox');
    expect(playerName(italiano, { animal: 'fox', color: 'gold' })).toBe('Volpe');
    expect(playerName(english, { animal: 'unicorn', color: 'red' })).toBe('Someone');
    expect(playerName(italiano, { animal: 'unicorn', color: 'red' })).toBe('Qualcuno');
    expect(playerName(english, { animal: '__proto__', color: 'constructor' })).toBe('Someone');
  });

  it('changes only the color word when the color changes, and only the animal word when the animal does', () => {
    expect(playerName(english, { animal: 'koala', color: 'blue' })).toBe('Blue Koala');
    expect(playerName(english, { animal: 'octopus', color: 'blue' })).toBe('Blue Octopus');
  });
});

describe('the dictionaries of the players', () => {
  it.each([['English', en], ['Italian', italian], ['French', french]])('give every animal a gender in %s', (_language, dictionary) => {
    for (const animal of PLAYER_ANIMALS) expect(['m', 'f']).toContain(dictionary.players.animals[animal].gender);
  });

  it('name exactly the animals and the colors of the contract, in every language', () => {
    for (const dictionary of [en, italian, french]) {
      expect(Object.keys(dictionary.players.animals).sort()).toEqual([...PLAYER_ANIMALS].sort());
      expect(Object.keys(dictionary.players.colors).sort()).toEqual([...PLAYER_COLORS].sort());
    }
  });
});

describe('the texts about a player', () => {
  it.each([['English', en], ['Italian', italian], ['French', french]])('name the player in every one of them in %s', (_language, dictionary) => {
    for (const text of [dictionary.players.colorTaken, dictionary.players.highlight]) {
      expect(text).toContain('{name}');
    }
  });
});

describe('animalArtId', () => {
  it('gives the drawing of an animal', () => {
    for (const animal of PLAYER_ANIMALS) expect(animalArtId(animal)).toBe(animal);
  });

  it('has a drawing for every animal of the contract and for no other', () => {
    expect([...ANIMAL_ART_IDS].sort()).toEqual([...PLAYER_ANIMALS].sort());
  });

  it('gives one of ours, always the same, for an animal it does not know (a server older than the page)', () => {
    for (const animal of ['panda', 'otter', 'unicorn', '__proto__', '']) {
      expect(ANIMAL_ART_IDS).toContain(animalArtId(animal));
      expect(animalArtId(animal)).toBe(animalArtId(animal));
    }
    expect(playerName(english, { animal: 'panda', color: 'red' })).toBe('Someone');
  });
});
