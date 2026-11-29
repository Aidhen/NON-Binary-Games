'use client';
import type { LobbyVote, PlayerProfile } from '@nbg/shared';
import { GameBox } from './GameBox';
import type { GameEntry } from './types';
import { cn } from '@/lib/utils';
import { useTranslation } from '@/lib/i18n/TranslationContext';

interface GameCarouselProps {
  games: readonly GameEntry[];
  /** The id of the box the player is looking at. */
  selectedId: string | null;
  onSelect: (id: string) => void;
  votes: LobbyVote[];
  players: PlayerProfile[];
  enabled: boolean;
}

/**
 * The boxes on the table, side by side. On a phone they swipe sideways; from 640px they wrap, and from 1000px
 * they are one row. They are centered, so the table looks right with one game as with eight. The layout knows nothing about a single
 * game: a box is its registry entry and its cover.
 *
 * `contain: paint` keeps what the boxes draw (shadows, the lid of the chosen box) inside the row. Without it a
 * phone measured the whole row as part of the page, made the page wider than the screen, and let it slide sideways.
 */
export function GameCarousel({ games, selectedId, onSelect, votes, players, enabled }: Readonly<GameCarouselProps>) {
  const { t } = useTranslation();

  return (
    <ul
      aria-label={t('lobby.games')}
      className={cn(
        "-mx-4 flex snap-x snap-mandatory gap-3 overflow-x-auto px-4 pb-5 [contain:paint] [justify-content:safe_center]",
        // From 640px the boxes wrap and stay centered; from 1000px the six fit in one row of the table.
        "sm:mx-0 sm:flex-wrap sm:justify-center sm:overflow-visible sm:px-0 sm:snap-none min-[1000px]:flex-nowrap"
      )}
    >
      {games.map((game, index) => (
        <li key={game.id} className="shrink-0 snap-center">
          <GameBox
            game={game}
            index={index}
            selected={game.id === selectedId}
            voters={players.filter(({ alias }) => votes.some((vote) => vote.alias === alias && vote.game === game.id))}
            playerCount={players.length}
            enabled={enabled}
            onSelect={() => onSelect(game.id)}
          />
        </li>
      ))}
    </ul>
  );
}
