'use client';
import type { PlayerColor, PlayerProfile } from '@nbg/shared';
import { PlayerBar } from '../players/PlayerBar';
import { CopyLinkButton } from './CopyLinkButton';
import { RoomCode } from './RoomCode';
import { useTranslation } from '@/lib/i18n/TranslationContext';
import { useHighlight } from '@/lib/useHighlight';
import { useNewRoom } from '@/lib/useNewRoom';

interface RoomCardProps {
  roomId: string;
  /** The players in the room, in the order they came. */
  players: PlayerProfile[];
  /** Who the player is in that list (their alias), once the server has said so. */
  self: string | null;
  /** Came by a link to a room that was empty: says the link may be old instead of the invitation. */
  arrivedAlone?: boolean;
  onPickColor: (color: PlayerColor) => void;
}

/**
 * The strip on top of the table: the label of the room (the drawings are only a way to recognize it, the link is
 * what lets people in), the button that copies the link, who is here, and, for whoever is alone, what to do next.
 * It sits above the boxes so that on a phone the invite is in the first screen.
 */
export function RoomCard({ roomId, players, self, arrivedAlone = false, onPickColor }: Readonly<RoomCardProps>) {
  const { t } = useTranslation();
  const { highlighted, highlight } = useHighlight();
  const alone = players.length < 2;
  const openNewRoom = useNewRoom();

  return (
    <section
      aria-label={t('lobby.yourRoom')}
      className="flex w-full flex-col gap-3 rounded-[var(--radius-paper)] bg-[var(--paper)] p-3 shadow-[var(--shadow-paper)] sm:p-4"
    >
      <div className="flex items-center justify-between gap-3">
        <h1 className="m-0">
          <RoomCode roomId={roomId} iconClassName="size-8 sm:size-9" />
        </h1>
        <CopyLinkButton />
      </div>
      {alone && arrivedAlone && (
        <p className="text-sm font-medium text-[var(--subtitle-text)]">
          <strong className="font-bold text-[var(--title-text)]">{t('lobby.aloneTitle')}</strong> {t('lobby.aloneBefore')}{' '}
          <button type="button" onClick={openNewRoom} className="cursor-pointer font-bold text-[var(--title-text)] underline">{t('lobby.aloneNew')}</button>
          {t('lobby.aloneAfter')}
        </p>
      )}
      {alone && !arrivedAlone && <p className="text-sm font-medium text-[var(--subtitle-text)]">{t('lobby.invite')}</p>}

      <PlayerBar players={players} self={self} highlightedAlias={highlighted} onPickColor={onPickColor} onHighlight={highlight} align="start" />
    </section>
  );
}
