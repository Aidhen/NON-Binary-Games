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
  /** 'chips' (default) with names, for the table; 'heads' for a game: circles, names on tap, no announcements. */
  variant?: 'chips' | 'heads';
}

/**
 * Who is in the room, above the board. The player is first and clicking their chip opens the color
 * picker; clicking another chip points that player out on the board. A hidden status line tells screen
 * reader users who comes and who leaves.
 */
export function PlayerBar({ players, self, highlightedAlias, onPickColor, onHighlight, align = 'center', variant = 'chips' }: Readonly<PlayerBarProps>) {
  const { t } = useTranslation();
  const pickerId = useId();
  const ownChip = useRef<HTMLButtonElement>(null);
  const previous = useRef<PlayerProfile[]>([]);
  const [pickerOpen, setPickerOpen] = useState(false);
  const [announcement, setAnnouncement] = useState('');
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

  useEffect(() => {
    if (heads) return;
    const before = previous.current;
    previous.current = players;
    // The first list is the room as it was when the player came: nobody "joined" in front of them.
    if (before.length === 0) return;

    const was = new Set(before.map(({ alias }) => alias));
    const is = new Set(players.map(({ alias }) => alias));
    const text = [
      ...players.filter(({ alias }) => !was.has(alias) && alias !== self).map((player) => t('players.joined').replace('{name}', playerName(t, player))),
      ...before.filter(({ alias }) => !is.has(alias)).map((player) => t('players.left').replace('{name}', playerName(t, player))),
    ].join('. ');
    if (text) setAnnouncement(text);
  }, [players, self, t, heads]);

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
      <div ref={root} className="relative">
        {players.length > 0 && (
          <ul aria-label={t('players.title')} className="flex flex-wrap items-center gap-1.5 pb-4 pl-1">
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
          <p className="absolute left-0 top-full z-20 -mt-1 whitespace-nowrap rounded-full bg-[var(--paper)] px-3 py-1 text-xs font-bold text-[var(--title-text)] shadow-[var(--shadow-paper-sm)]">
            {playerName(t, namedPlayer)}
          </p>
        )}

        {open && own && (
          <div className="absolute left-0 top-full z-20 mt-1 w-[min(20rem,calc(100vw-2rem))]">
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

      <output className="sr-only">{announcement}</output>
    </div>
  );
}
