import { fireEvent, render, screen, within } from '@testing-library/react';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import type { GameId, LobbyVote, PlayerProfile } from '@nbg/shared';
import { Lobby } from './Lobby';
import type { GameEntry } from '../games/types';
import type { ConnectionStatus } from '@/lib/useConnectionStatus';

// The English dictionary, so that a sentence with names in it can be read; a key it does not have stays as it is. The test games have made-up ids, so that their titles stay keys and not the names of the real games.
vi.mock('@/lib/i18n/TranslationContext', async () => {
  const { en } = await import('@/locales/en');
  const t = (path: string) => path.split('.').reduce<unknown>((current, part) => (current as Record<string, unknown> | undefined)?.[part], en) as string ?? path;
  return { useTranslation: () => ({ t }) };
});

// What the page opened itself is only known to useNewRoom; the test says which rooms those are.
const mocks = vi.hoisted(() => ({ createdHere: new Set<string>(), openNewRoom: vi.fn() }));
vi.mock('@/lib/useNewRoom', () => ({ useNewRoom: () => mocks.openNewRoom, wasCreatedHere: (id: string) => mocks.createdHere.has(id) }));

const Cover = ({ index }: { index: number }) => <span data-testid="cover" data-index={index} />;
const available = (id: string): GameEntry => ({ id: id as GameId, status: 'available', titleKey: `games.${id}.title`, Cover, minPlayers: 1, maxPlayers: 5, Game: () => null });
const soon = (id: string): GameEntry => ({ id, status: 'soon', titleKey: `games.${id}.title`, Cover, minPlayers: 2, maxPlayers: 2 });

const oneGame = [available('first'), soon('later')];
const twoGames = [available('first'), available('other'), soon('later')];

const koala: PlayerProfile = { alias: 'aaaaaaaaaaaa', animal: 'koala', color: 'red' };
const fox: PlayerProfile = { alias: 'bbbbbbbbbbbb', animal: 'fox', color: 'blue' };
const owl: PlayerProfile = { alias: 'cccccccccccc', animal: 'owl', color: 'teal' };
const ROOM = '3f2b8c1e-9d4a-4b7e-8a2c-5d6e7f8a9b0c';

const onVote = vi.fn();
const onRetry = vi.fn();

interface Options { votes?: LobbyVote[] | null; games?: GameEntry[]; status?: ConnectionStatus; players?: PlayerProfile[] }

const renderLobby = ({ votes = [], games = oneGame, status = 'connected', players = [koala, fox] }: Options = {}) =>
  render(<Lobby roomId={ROOM} games={games} players={players} self={koala.alias} votes={votes} status={status} onRetry={onRetry} onVote={onVote} onPickColor={vi.fn()} />);

const box = (id: string) => screen.getByRole('button', { name: new RegExp(`^games\\.${id}\\.title`) });
const openButton = () => screen.getByRole('button', { name: /^Open\b|Take my vote back/ });

beforeEach(() => {
  mocks.createdHere.clear();
  mocks.openNewRoom.mockClear();
  onVote.mockClear();
  onRetry.mockClear();
});

describe('Lobby', () => {
  it('puts one box on the table for every game, in the order of the list', () => {
    renderLobby({ games: twoGames });

    const boxes = within(screen.getByRole('list', { name: 'Games' })).getAllByRole('listitem');
    expect(boxes).toHaveLength(3);
    expect(screen.getAllByTestId('cover').map((cover) => cover.dataset.index)).toEqual(['0', '1', '2']);
  });

  it('lifts the lid of the first game that can be played, so that one tap is enough', () => {
    renderLobby();

    expect(box('first')).toHaveAttribute('aria-pressed', 'true');
    fireEvent.click(openButton());

    expect(onVote).toHaveBeenCalledExactlyOnceWith('first');
  });

  it('votes for the box the player picked', () => {
    renderLobby({ games: twoGames });

    fireEvent.click(box('other'));

    expect(box('other')).toHaveAttribute('aria-pressed', 'true');
    expect(box('first')).toHaveAttribute('aria-pressed', 'false');
    expect(onVote).not.toHaveBeenCalled();

    fireEvent.click(openButton());
    expect(onVote).toHaveBeenCalledExactlyOnceWith('other');
  });

  it('starts from the box the player already voted for, and offers to take the vote back', () => {
    renderLobby({ games: twoGames, votes: [{ alias: koala.alias, game: 'other' as GameId }] });

    expect(box('other')).toHaveAttribute('aria-pressed', 'true');
    expect(openButton()).toHaveAccessibleName('Take my vote back');
    expect(openButton()).toHaveAttribute('aria-pressed', 'true');

    fireEvent.click(openButton());
    expect(onVote).toHaveBeenCalledExactlyOnceWith(null);
  });

  it('lets the player change their mind by opening another box', () => {
    renderLobby({ games: twoGames, votes: [{ alias: koala.alias, game: 'other' as GameId }] });

    fireEvent.click(box('first'));
    expect(openButton()).toHaveAccessibleName('Open games.first.title');

    fireEvent.click(openButton());
    expect(onVote).toHaveBeenCalledExactlyOnceWith('first');
  });

  it('does not take the vote of another player for the vote of this one, and says who wants what', () => {
    renderLobby({ votes: [{ alias: fox.alias, game: 'first' as GameId }] });

    expect(openButton()).toHaveAccessibleName('Open games.first.title');
    expect(screen.getByText('Blue Fox wants games.first.title')).toBeInTheDocument();
  });

  it('keeps a game that is only announced closed: it is not a button and cannot be picked', () => {
    renderLobby();

    expect(screen.queryByRole('button', { name: /games.later.title/ })).not.toBeInTheDocument();
    expect(screen.getByText('games.later.title')).toBeInTheDocument();
    expect(screen.getByText('Soon')).toBeInTheDocument();
  });

  it('has nothing to open when no game can be played yet', () => {
    renderLobby({ games: [soon('later')] });

    expect(openButton()).toBeDisabled();
  });

  it('puts the room strip before the boxes, and the invite line only when the player is alone', () => {
    mocks.createdHere.add(ROOM);
    const view = renderLobby({ players: [koala] });

    const strip = screen.getByRole('region', { name: 'Your room' });
    expect(strip.compareDocumentPosition(screen.getByRole('list', { name: 'Games' })) & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy();
    expect(screen.getByText('Send the link to whoever you want at the table.')).toBeInTheDocument();
    expect(within(strip).getByRole('button', { name: /Copy link/ })).toBeInTheDocument();

    view.rerender(<Lobby roomId={ROOM} games={oneGame} players={[koala, fox]} self={koala.alias} votes={[]} status="connected" onRetry={onRetry} onVote={onVote} onPickColor={vi.fn()} />);
    expect(screen.queryByText('Send the link to whoever you want at the table.')).not.toBeInTheDocument();
  });

  describe('alone in a room the page did not create', () => {
    const rerender = (view: ReturnType<typeof renderLobby>, players: PlayerProfile[], votes: LobbyVote[] | null = []) =>
      view.rerender(<Lobby roomId={ROOM} games={oneGame} players={players} self={koala.alias} votes={votes} status="connected" onRetry={onRetry} onVote={onVote} onPickColor={vi.fn()} />);

    it('says nobody is here, instead of the invite, with a way to open a room of their own', () => {
      renderLobby({ players: [koala] });

      expect(screen.getByText('Nobody else is here yet.')).toBeInTheDocument();
      expect(screen.queryByText('Send the link to whoever you want at the table.')).not.toBeInTheDocument();
      fireEvent.click(screen.getByRole('button', { name: 'open a room of your own' }));
      expect(mocks.openNewRoom).toHaveBeenCalledOnce();
    });

    it('is not shown to the player who opened the room, who keeps the invite', () => {
      mocks.createdHere.add(ROOM);
      renderLobby({ players: [koala] });

      expect(screen.queryByText('Nobody else is here yet.')).not.toBeInTheDocument();
      expect(screen.getByText('Send the link to whoever you want at the table.')).toBeInTheDocument();
    });

    it('is not shown when the room already has company', () => {
      renderLobby({ players: [koala, fox] });

      expect(screen.queryByText('Nobody else is here yet.')).not.toBeInTheDocument();
      expect(screen.queryByText('Send the link to whoever you want at the table.')).not.toBeInTheDocument();
    });

    it('waits for the answer of the room: nothing while the join is pending', () => {
      const view = renderLobby({ players: [], votes: null });
      expect(screen.queryByText('Nobody else is here yet.')).not.toBeInTheDocument();

      rerender(view, [koala]);
      expect(screen.getByText('Nobody else is here yet.')).toBeInTheDocument();
    });

    it('ends for good when somebody joins, also if they leave again', () => {
      const view = renderLobby({ players: [koala] });
      expect(screen.getByText('Nobody else is here yet.')).toBeInTheDocument();

      rerender(view, [koala, fox]);
      expect(screen.queryByText('Nobody else is here yet.')).not.toBeInTheDocument();

      rerender(view, [koala]);
      expect(screen.queryByText('Nobody else is here yet.')).not.toBeInTheDocument();
      expect(screen.getByText('Send the link to whoever you want at the table.')).toBeInTheDocument();
    });
  });

  it('keeps the boxes in one row from 1000px, wrapped from 640px and swiping below', () => {
    renderLobby();

    const row = screen.getByRole('list', { name: 'Games' });
    expect(row).toHaveClass('overflow-x-auto', 'sm:flex-wrap', 'min-[1000px]:flex-nowrap');
  });

  it('shows the table but lets nobody vote until the room has answered, and says it is waiting', () => {
    renderLobby({ votes: null, status: 'connecting' });

    expect(openButton()).toBeDisabled();
    expect(box('first')).toBeDisabled();
    expect(screen.getByText('Setting the table…')).toBeInTheDocument();
    expect(screen.getByRole('region', { name: 'Your room' })).toBeInTheDocument();
  });

  it('explains a slow server on the table itself and offers to try again when it gave up', () => {
    renderLobby({ votes: null, status: 'failed' });

    expect(screen.getByText('We can\'t reach the server')).toBeInTheDocument();
    fireEvent.click(screen.getByRole('button', { name: 'Try again' }));

    expect(onRetry).toHaveBeenCalledOnce();
  });

  it('stops talking about the server once the room has answered', () => {
    renderLobby({ votes: [], status: 'connected' });

    expect(screen.queryByText('Setting the table…')).not.toBeInTheDocument();
    expect(screen.queryByText('The server is waking up')).not.toBeInTheDocument();
  });

  it('shows who is in the room, and keeps the emotes for the game', () => {
    renderLobby();

    expect(screen.getByRole('list', { name: 'Players in this room' })).toBeInTheDocument();
    expect(screen.queryByRole('group', { name: 'Reactions' })).not.toBeInTheDocument();
  });

  it('names the game on the button', () => {
    renderLobby({ games: twoGames });

    fireEvent.click(box('other'));

    expect(openButton()).toHaveAccessibleName('Open games.other.title');
  });

  it('starts from the box the room wants most, when the player has not picked or voted', () => {
    renderLobby({ games: twoGames, players: [koala, fox, owl], votes: [{ alias: fox.alias, game: 'other' as GameId }, { alias: owl.alias, game: 'other' as GameId }] });

    expect(box('other')).toHaveAttribute('aria-pressed', 'true');
    expect(openButton()).toHaveAccessibleName('Open games.other.title');
  });

  it('does not move the selection from under a player who picked a box themselves', () => {
    const view = renderLobby({ games: twoGames, players: [koala, fox, owl] });

    fireEvent.click(box('first'));
    view.rerender(<Lobby roomId={ROOM} games={twoGames} players={[koala, fox, owl]} self={koala.alias} votes={[{ alias: fox.alias, game: 'other' as GameId }, { alias: owl.alias, game: 'other' as GameId }]} status="connected" onRetry={onRetry} onVote={onVote} onPickColor={vi.fn()} />);

    expect(box('first')).toHaveAttribute('aria-pressed', 'true');
    expect(box('other')).toHaveAttribute('aria-pressed', 'false');
  });

  it('says who wants what by the names of the chips, one game or two', () => {
    renderLobby({ games: twoGames, players: [koala, fox, owl], votes: [{ alias: fox.alias, game: 'other' as GameId }, { alias: owl.alias, game: 'other' as GameId }] });

    expect(screen.getByText('Blue Fox and Teal Owl want games.other.title')).toBeInTheDocument();
    expect(screen.queryByText(/Votes are split/)).not.toBeInTheDocument();
  });

  it('says that the votes are split, and how a box opens, when two games have votes', () => {
    renderLobby({ games: twoGames, votes: [{ alias: koala.alias, game: 'first' as GameId }, { alias: fox.alias, game: 'other' as GameId }] });

    expect(screen.getByText('Red Koala wants games.first.title')).toBeInTheDocument();
    expect(screen.getByText('Blue Fox wants games.other.title')).toBeInTheDocument();
    expect(screen.getByText('Votes are split: a box opens when more than half of the room picks it.')).toBeInTheDocument();
  });
});
