'use client';
import { useEffect, useId, useRef, useState } from 'react';
import type { PlayerColor, PlayerProfile } from '@nbg/shared';
import { useTranslation } from '@/lib/i18n/TranslationContext';
import { playerName } from '@/lib/playerNames';
import { ColorPicker } from './ColorPicker';
import { PlayerChip } from './PlayerChip';

interface PlayerBarProps {
  /** The players in the room, in the order they came. */
  players: PlayerProfile[];
  /** Who the player is in that list (their alias), once the server has said so. */
  self: string | null;
  /** The player who is being pointed out on the board, if any. */
  highlightedAlias: string | null;
  onPickColor: (color: PlayerColor) => void;
  onHighlight: (alias: string) => void;
}

/**
 * Who is in the room, above the board. The player is first and clicking their chip opens the color
 * picker; clicking another chip points that player out on the board.
 */
export function PlayerBar({ players, self, highlightedAlias, onPickColor, onHighlight }: Readonly<PlayerBarProps>) {
  const { t } = useTranslation();
  const pickerId = useId();
  const ownChip = useRef<HTMLButtonElement>(null);
  const [pickerOpen, setPickerOpen] = useState(false);

  const own = players.find(({ alias }) => alias === self);
  const others = players.filter(({ alias }) => alias !== self);
  const open = pickerOpen && own !== undefined;

  useEffect(() => { if (!own) setPickerOpen(false); }, [own]);

  const closePicker = () => {
    setPickerOpen(false);
    ownChip.current?.focus();
  };

  // The own chip opens and closes the picker; the chip of another player points that player out.
  const onChipClick = (player: PlayerProfile) => {
    if (player.alias !== self) onHighlight(player.alias);
    else if (open) closePicker();
    else setPickerOpen(true);
  };

  return (
    <div className="flex w-full flex-col items-center gap-3">
      {players.length > 0 && (
        <ul aria-label={t('players.title')} className="flex w-full flex-wrap items-center justify-center gap-2">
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
