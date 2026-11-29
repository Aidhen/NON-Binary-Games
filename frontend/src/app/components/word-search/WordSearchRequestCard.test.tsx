import { fireEvent, render, screen } from '@testing-library/react';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import type { PlayerProfile, WordSearchRequest } from '@nbg/shared';
import { WordSearchRequestCard } from './WordSearchRequestCard';

// The English dictionary, so that the sentence with the names in it can be read.
vi.mock('@/lib/i18n/TranslationContext', async () => {
  const { en } = await import('@/locales/en');
  const t = (path: string) => path.split('.').reduce<unknown>((current, part) => (current as Record<string, unknown> | undefined)?.[part], en) as string ?? path;
  return { useTranslation: () => ({ t }) };
});

const koala: PlayerProfile = { alias: 'aaaaaaaaaaaa', animal: 'koala', color: 'red' };
const fox: PlayerProfile = { alias: 'bbbbbbbbbbbb', animal: 'fox', color: 'blue' };
const owl: PlayerProfile = { alias: 'cccccccccccc', animal: 'owl', color: 'teal' };
const players = [koala, fox, owl];

const restart: WordSearchRequest = { change: { kind: 'restart', difficulty: 'hard' }, by: fox.alias, agree: [fox.alias] };
const language: WordSearchRequest = { change: { kind: 'language', language: 'it' }, by: fox.alias, agree: [fox.alias] };

const onAgree = vi.fn();
const renderCard = (request: WordSearchRequest, self: string | null = koala.alias) =>
  render(<WordSearchRequestCard request={request} players={players} self={self} onAgree={onAgree} />);

beforeEach(() => onAgree.mockClear());

describe('WordSearchRequestCard', () => {
  it('says what is asked, by whom, and how many agree', () => {
    renderCard(restart);

    expect(screen.getByText('New puzzle, hard, asked by Blue Fox. The words found so far would be lost.')).toBeInTheDocument();
    expect(screen.getByText('1 of 3 agree')).toBeInTheDocument();
  });

  it('names the language in itself when a language is asked', () => {
    renderCard(language);

    expect(screen.getByText('New puzzle in Italiano, asked by Blue Fox. The words found so far would be lost.')).toBeInTheDocument();
  });

  it('agrees with a button, and sends nothing until then', () => {
    renderCard(restart);
    expect(onAgree).not.toHaveBeenCalled();

    fireEvent.click(screen.getByRole('button', { name: 'Agree' }));

    expect(onAgree).toHaveBeenCalledOnce();
    expect(onAgree).toHaveBeenCalledWith({ kind: 'restart', difficulty: 'hard' });
  });

  it('keeps playing without sending anything, and asks again when the request is another one', () => {
    const { rerender } = renderCard(restart);

    fireEvent.click(screen.getByRole('button', { name: 'Keep playing' }));
    expect(onAgree).not.toHaveBeenCalled();
    expect(screen.queryByRole('button', { name: 'Agree' })).not.toBeInTheDocument();

    rerender(<WordSearchRequestCard request={{ ...restart, agree: [fox.alias, owl.alias] }} players={players} self={koala.alias} onAgree={onAgree} />);
    expect(screen.queryByRole('button', { name: 'Agree' })).not.toBeInTheDocument();

    rerender(<WordSearchRequestCard request={language} players={players} self={koala.alias} onAgree={onAgree} />);
    expect(screen.getByRole('button', { name: 'Agree' })).toBeInTheDocument();
  });

  it('says "you" to the player who asked, and waits instead of asking them again', () => {
    renderCard({ ...restart, by: koala.alias, agree: [koala.alias] });

    expect(screen.getByText('New puzzle, hard, asked by you. The words found so far would be lost.')).toBeInTheDocument();
    expect(screen.getByText('Waiting for the others. 1 of 3 agree')).toBeInTheDocument();
    expect(screen.queryByRole('button')).not.toBeInTheDocument();
  });

  it('shows no name for an asker the page does not know, and takes nothing from the prototype', () => {
    renderCard({ ...restart, by: 'constructor' });

    expect(screen.getByText(/asked by Someone/i)).toBeInTheDocument();
  });
});
