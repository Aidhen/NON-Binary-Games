'use client';
import type { Ref } from 'react';
import type { PlayerProfile } from '@nbg/shared';
import { useTranslation } from '@/lib/i18n/TranslationContext';
import { styleOfColor } from '@/lib/playerPalette';
import { AnimalHead } from './AnimalHead';
import { cn } from '@/lib/utils';

interface PlayerChipProps {
  profile: PlayerProfile;
  /** The generated name, in the language of the page. */
  name: string;
  isSelf: boolean;
  isHighlighted: boolean;
  /** Only for the chip of the player: whether the color picker under it is open. */
  expanded: boolean;
  /** What a screen reader says: the player's own chip says who they are, the others say what a click does. */
  label: string;
  onClick: () => void;
  buttonRef?: Ref<HTMLButtonElement>;
  /** Only the head, as a circle: in a game the names would take the room of the board. */
  compact?: boolean;
}

/**
 * One player: the head of the animal in the color of the player, the name and the same color around them. The player's own
 * chip opens the color picker; the chips of the others point them out on the board. The animal and the name
 * are what tells players apart without relying on color.
 */
export function PlayerChip({ profile, name, isSelf, isHighlighted, expanded, label, onClick, buttonRef, compact = false }: Readonly<PlayerChipProps>) {
  const { t } = useTranslation();
  const style = styleOfColor(profile.color);

  if (compact) {
    return (
      <button
        ref={buttonRef}
        type="button"
        onClick={onClick}
        aria-label={label}
        aria-expanded={isSelf ? expanded : undefined}
        data-highlighted={isHighlighted || undefined}
        className={cn(
          'relative grid size-10 cursor-pointer place-items-center rounded-full border-2 transition-all duration-200',
          style.border,
          style.tint,
          // Double ring for the player's own head: a second cue besides the "you" tag.
          isSelf && ['ring-2 ring-offset-2 ring-offset-[var(--bg)]', style.ring],
          isHighlighted && ['ring-4 motion-safe:animate-pulse', style.ring],
        )}
      >
        <AnimalHead animal={profile.animal} color={profile.color} className="size-7" />
        {isSelf && (
          <span aria-hidden="true" className="absolute -bottom-2.5 left-1/2 -translate-x-1/2 rounded-full bg-[var(--paper)] px-1.5 py-0.5 text-[10px] font-bold uppercase leading-none tracking-wider shadow-[var(--shadow-paper-sm)] text-[var(--subtitle-text)]">
            {t('players.you')}
          </span>
        )}
      </button>
    );
  }

  return (
    <button
      ref={buttonRef}
      type="button"
      onClick={onClick}
      aria-label={label}
      title={name}
      aria-expanded={isSelf ? expanded : undefined}
      data-highlighted={isHighlighted || undefined}
      className={cn(
        'flex cursor-pointer items-center gap-1.5 whitespace-nowrap rounded-full border-2 py-0.5 pl-1 pr-2.5 text-sm font-bold',
        'text-[var(--title-text)] transition-all duration-200',
        style.border,
        style.tint,
        isSelf && ['ring-2 ring-offset-2 ring-offset-[var(--bg)]', style.ring],
        isHighlighted && ['ring-4 motion-safe:animate-pulse', style.ring],
      )}
    >
      <AnimalHead animal={profile.animal} color={profile.color} className="size-7" />
      <span>{name}</span>
      {isSelf && (
        <span aria-hidden="true" className="text-xs font-bold uppercase tracking-wider text-[var(--subtitle-text)]">
          {t('players.you')}
        </span>
      )}
    </button>
  );
}
