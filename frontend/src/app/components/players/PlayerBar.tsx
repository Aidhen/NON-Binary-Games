'use client';
import { useEffect, useId, useRef, useState } from 'react';
import type { PlayerColor, PlayerProfile } from '@nbg/shared';
import { useTranslation } from '@/lib/i18n/TranslationContext';
import { playerName } from '@/lib/playerNames';
import { ColorPicker } from './ColorPicker';
import { PlayerChip } from './PlayerChip';
import { cn } from '@/lib/utils';

interface PlayerBarProps {
  /** The players in the room, in the order they came. */
  players: PlayerProfile[];
  /** Who the player is in that list (their alias), once the server has said so. */
  self: string | null;
  /** The player who is being pointed out on the board, if any. */
  highlightedAlias: string | null;
  onPickColor: (color: PlayerColor) => void;
  onHighlight: (alias: string) => void;
  /** Where the chips start: centered over a board, at the left in a strip that reads from the left. */
  align?: 'center' | 'start';
  /** 'chips' (default) with names, for the table; 'heads' for a game: circles, names on tap. */
  variant?: 'chips' | 'heads';
}

/**
 * Who is in the room, above the board. The player is first and clicking their chip opens the color
 * picker; clicking another chip points that player out on the board.
 */
export function PlayerBar({ players, self, highlightedAlias, onPickColor, onHighlight, align = 'center', variant = 'chips' }: Readonly<PlayerBarProps>) {
  const { t } = useTranslation();
  const pickerId = useId();
  const ownChip = useRef<HTMLButtonElement>(null);
  const [pickerOpen, setPickerOpen] = useState(false);
  const [named, setNamed] = useState<string | null>(null);
  const root = useRef<HTMLDivElement>(null);
  const heads = variant === 'heads';

  const own = players.find(({ alias }) => alias === self);
  const others = players.filter(({ alias }) => alias !== self);
  const open = pickerOpen && own !== undefined;

  useEffect(() => { if (!own) setPickerOpen(false); }, [own]);

  // The name bubble closes with a tap elsewhere or Escape.
  useEffect(() => {
    if (!named) return;
    const away = (event: Event) => { if (!root.current?.contains(event.target as Node)) setNamed(null); };
    const escape = (event: KeyboardEvent) => { if (event.key === 'Escape') setNamed(null); };
    document.addEventListener('pointerdown', away);
    document.addEventListener('keydown', escape);
    return () => { document.removeEventListener('pointerdown', away); document.removeEventListener('keydown', escape); };
  }, [named]);

  const closePicker = () => {
    setPickerOpen(false);
    ownChip.current?.focus();
  };

  // The own chip opens and closes the picker; the chip of another player points that player out.
  const onChipClick = (player: PlayerProfile) => {
    if (player.alias !== self) {
      onHighlight(player.alias);
      if (heads) setNamed((now) => (now === player.alias ? null : player.alias));
    } else if (open) closePicker();
    else {
      setNamed(null);
      setPickerOpen(true);
    }
  };

  const namedPlayer = heads && !open ? others.find(({ alias }) => alias === named) : undefined;

  if (heads) {
    return (
      <div ref={root} className="relative flex w-full justify-center">
        {players.length > 0 && (
          <ul aria-label={t('players.title')} className="flex flex-wrap items-center justify-center gap-1.5 pb-4">
            {[...(own ? [own] : []), ...others].map((player) => {
              const isSelf = player.alias === self;
              const name = playerName(t, player);

              return (
                <li key={player.alias}>
                  <PlayerChip
                    compact
                    profile={player}
                    name={name}
                    isSelf={isSelf}
                    isHighlighted={player.alias === highlightedAlias}
                    expanded={open}
                    label={isSelf ? `${name} (${t('players.you')})` : t('players.highlight').replace('{name}', name)}
                    buttonRef={isSelf ? ownChip : undefined}
                    onClick={() => onChipClick(player)}
                  />
                </li>
              );
            })}
          </ul>
        )}

        {namedPlayer && (
          <p className="absolute left-1/2 top-full z-20 -mt-1 -translate-x-1/2 whitespace-nowrap rounded-full bg-[var(--paper)] px-3 py-1 text-xs font-bold text-[var(--title-text)] shadow-[var(--shadow-paper-sm)]">
            {playerName(t, namedPlayer)}
          </p>
        )}

        {open && own && (
          <div className="absolute left-1/2 top-full z-20 mt-1 w-[min(20rem,calc(100vw-2rem))] -translate-x-1/2">
            <ColorPicker id={pickerId} current={own.color} others={others} onPick={(color) => { onPickColor(color); closePicker(); }} onClose={closePicker} />
          </div>
        )}
      </div>
    );
  }

  return (
    <div className={cn("flex w-full flex-col gap-3", align === 'start' ? 'items-start' : 'items-center')}>
      {players.length > 0 && (
        <ul aria-label={t('players.title')} className={cn("flex w-full flex-wrap items-center gap-2", align === 'start' ? 'justify-start' : 'justify-center')}>
          {[...(own ? [own] : []), ...others].map((player) => {
            const isSelf = player.alias === self;
            const name = playerName(t, player);

            return (
              <li key={player.alias}>
                <PlayerChip
                  profile={player}
                  name={name}
                  isSelf={isSelf}
                  isHighlighted={player.alias === highlightedAlias}
                  expanded={open}
                  label={isSelf ? `${name} (${t('players.you')})` : t('players.highlight').replace('{name}', name)}
                  buttonRef={isSelf ? ownChip : undefined}
                  onClick={() => onChipClick(player)}
                />
              </li>
            );
          })}
        </ul>
      )}

      {open && own && (
        <ColorPicker
          id={pickerId}
          current={own.color}
          others={others}
          onPick={(color) => { onPickColor(color); closePicker(); }}
          onClose={closePicker}
        />
      )}
    </div>
  );
}
