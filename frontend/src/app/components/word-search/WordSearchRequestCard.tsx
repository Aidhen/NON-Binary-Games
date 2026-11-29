'use client';
import { useId, useState } from 'react';
import type { PlayerProfile, WordSearchChange, WordSearchRequest } from '@nbg/shared';
import { useTranslation } from '@/lib/i18n/TranslationContext';
import { playerName } from '@/lib/playerNames';
import { cn } from '@/lib/utils';
import { LANGUAGE_NAMES } from './languageNames';

interface WordSearchRequestCardProps {
  request: WordSearchRequest;
  players: PlayerProfile[];
  /** Who this player is in the list of players (their alias), once the server has said so. */
  self: string | null;
  onAgree: (change: WordSearchChange) => void;
}

const BUTTON = "cursor-pointer rounded-[var(--radius-control)] px-2.5 py-1.5 text-xs font-bold sm:px-3.5 sm:py-2 sm:text-sm shadow-[var(--shadow-paper-sm)] transition-transform duration-150 motion-reduce:transition-none active:translate-y-0.5";

/**
 * What the room is asked once words are found: a new puzzle (at a level, or in another language) that would throw
 * them away. It says who asked and how many agree. Whoever does not want it can keep playing: nothing is sent, and the
 * question comes back only if somebody asks for something else.
 */
export function WordSearchRequestCard({ request, players, self, onAgree }: Readonly<WordSearchRequestCardProps>) {
  const { t } = useTranslation();
  const askId = useId();
  const { change, by, agree } = request;
  // Another request is another question, even for a player who said "keep playing" to the one before.
  const key = `${by}:${change.kind}:${change.kind === 'restart' ? change.difficulty : change.language}`;
  const [dismissed, setDismissed] = useState<string | null>(null);

  const agrees = self !== null && agree.includes(self);
  if (!agrees && dismissed === key) return null;

  const nameOf = () => {
    if (by === self) return t('wordSearch.requestYou');
    const asker = players.find(({ alias }) => alias === by);
    return asker ? playerName(t, asker) : t('players.someone');
  };
  const name = nameOf();
  const question = change.kind === 'restart'
    ? t('wordSearch.requestRestart').replace('{level}', t(`sudoku.${change.difficulty}`).toLowerCase())
    : t('wordSearch.requestLanguage').replace('{language}', LANGUAGE_NAMES[change.language]);
  const progress = t('wordSearch.requestProgress').replace('{count}', String(agree.length)).replace('{total}', String(players.length));

  return (
    <fieldset aria-labelledby={askId} className="m-0 flex w-full min-w-0 flex-col gap-2 rounded-[var(--radius-paper)] border-0 bg-[var(--paper)] p-3 shadow-[var(--shadow-paper-sm)]">
      <p id={askId} className="text-sm font-bold text-[var(--title-text)]">{question.replace('{name}', name)}</p>
      <p className="text-sm font-bold text-[var(--subtitle-text)]">{agrees ? `${t('wordSearch.requestWaiting')} ${progress}` : progress}</p>
      {!agrees && (
        <div className="flex flex-wrap gap-2">
          <button type="button" onClick={() => onAgree(change)} className={cn(BUTTON, "bg-[var(--accent)] text-[var(--accent-ink)]")}>{t('wordSearch.requestAgree')}</button>
          <button type="button" onClick={() => setDismissed(key)} className={cn(BUTTON, "bg-[var(--paper-well)] text-[var(--title-text)]")}>{t('lobby.keepPlaying')}</button>
        </div>
      )}
    </fieldset>
  );
}
