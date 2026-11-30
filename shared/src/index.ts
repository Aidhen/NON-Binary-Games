import type { SudokuPuzzle, Difficulty } from './games/sudoku/types';
import type { TakuzuGrid } from './games/takuzu/types';
import type { FlowerCellChange, FlowerGrid, FlowerStatus } from './games/flower-field/types';
import type { MemoryCardLocked, MemoryCardMatched, MemoryCardOpen, MemoryCardShown } from './games/memory/types';
import type { WordLanguage, WordSearchGrid } from './games/word-search/types';
import type { Emote } from './emotes';
import type { GameId } from './games';
import type { PlayerColor, PlayerProfile } from './players';
import type { CellUpdatePayload, CellUpdateResult, SudokuMistakesResult, FlowerFieldCellPayload, FlowerFieldModePayload, ToggleNotePayload, SelectCellPayload, WordSearchAgreePayload, WordSearchLanguagePayload, WordSearchSelectPayload, MemoryFlipPayload } from './schemas';

export * from './games/sudoku/index';
export * from './games/takuzu/index';
export * from './games/flower-field/index';
export * from './games/word-search/index';
export * from './games/memory/index';
export * from './schemas';
export * from './emotes';
export * from './feedback';
export * from './games';
export * from './players';

export type DifficultyLevel = Difficulty;

/** Players that can be in the same room (one color each, see the palette of the board). */
export const MAX_PLAYERS_PER_ROOM = 5;

/** `too-fast`: this connection (or the whole server) is creating rooms faster than a game needs. */
export type JoinError = 'room-full' | 'server-full' | 'too-fast';

/** Who wrote each note, by alias (see `SocketData.alias`): the identity of a player never leaves the server. */
export type NotesGrid = Record<string, Record<number, string>>;

/** The vote of one player, by alias (see `SocketData.alias`). */
export interface LobbyVote {
  alias: string;
  game: GameId;
}

/**
 * What a room is doing. `game` is null while the players are still at the table choosing, and `votes` says who
 * wants what. While a game is open, `tableVotes` says who wants to go back to the table (by alias): the room goes
 * back when more than half of it wants to, like it opens a game.
 */
export interface LobbyState {
  game: GameId | null;
  votes: LobbyVote[];
  tableVotes: string[];
}

/** What a Word Search in progress would become if the room agrees: a new puzzle at a level, or a new puzzle in another language. */
export type WordSearchChange = { kind: 'restart'; difficulty: DifficultyLevel } | { kind: 'language'; language: WordLanguage };

/**
 * A change that somebody asked for in a Word Search with words already found, and the room has not agreed to yet.
 * Everybody is told by alias: `by` is who asked, `agree` is everybody who wants it (the one who asked included).
 */
export interface WordSearchRequest {
  change: WordSearchChange;
  by: string;
  agree: string[];
}

/**
 * The Sudoku of a room, with everything a player needs to show it. The solution stays on the server, as in the
 * other games: the mistake mode that compares with it asks the server (see `sudoku:mistakes`).
 */
export interface SudokuStartedPayload {
  game: 'sudoku';
  board: SudokuPuzzle;
  currentGrid: number[][];
  notesGrid: NotesGrid;
  difficulty: DifficultyLevel;
}

/**
 * The Takuzu of a room. The solution stays on the server: the page can show a broken rule without it, and the
 * server is the one who says the puzzle is solved.
 */
export interface TakuzuStartedPayload {
  game: 'takuzu';
  size: number;
  /** The cells the puzzle gave, which nobody can change. */
  initial: TakuzuGrid;
  currentGrid: TakuzuGrid;
  difficulty: DifficultyLevel;
}

/**
 * The Flower Field of a room, as the players can see it. Where the mines are stays on the server until the game
 * is lost: `mines` is empty before that.
 */
export interface FlowerFieldStartedPayload {
  game: 'flower-field';
  size: number;
  mineCount: number;
  difficulty: DifficultyLevel;
  /** Opening a mine loses the game for the room. Off, the mine is only marked. */
  explosive: boolean;
  /** What each cell shows: closed, marked as a mine, or the number of mines around it (see FLOWER_HIDDEN and FLOWER_MARKED). */
  grid: FlowerGrid;
  /** Who put the flag on each cell, by alias, under the key `r-c`. */
  flags: Record<string, string>;
  status: FlowerStatus;
  mines: [number, number][];
}

/** A word the players have found: where it lies and who found it, by alias. Only the words found are told where they are. */
export interface WordSearchFound {
  word: string;
  alias: string;
  from: { r: number; c: number };
  to: { r: number; c: number };
}

/**
 * The Word Search of a room. The words to look for come in alphabetical order, so that the list says nothing about
 * where they lie. Where each word lies stays on the server until somebody finds it.
 * `hiddenLength` is how many letters the hidden word has: the cells no word covers spell it. The word itself never
 * travels, the page works it out from the words found.
 */
export interface WordSearchStartedPayload {
  game: 'word-search';
  size: number;
  difficulty: DifficultyLevel;
  language: WordLanguage;
  grid: WordSearchGrid;
  words: string[];
  hiddenLength: number;
  found: WordSearchFound[];
}

/**
 * The Memory of a room. The deck never leaves the server: a face is told when its card is flipped, so a player who
 * comes in (or comes back) learns the cards that are matched or open and nothing else. The cards that did not match
 * and are still locked (see MEMORY_MISMATCH_MS) are told as hidden, like the rest.
 */
export interface MemoryStartedPayload {
  game: 'memory';
  difficulty: DifficultyLevel;
  /** How many cards lie on the table, matched or not. They are told apart by their place, from 0. */
  cards: number;
  /** The pairs found, both cards of each. Who found them is not told. */
  matched: MemoryCardMatched[];
  /** The cards somebody holds face up right now, one at most for each player, with the time each one has left. */
  open: MemoryCardOpen[];
}

/**
 * The table of a Memory as it is now, for the player whose flip was refused: the same as what a newcomer learns, plus
 * the cards locked after a mismatch with the time they have left. Their faces were told to the whole room when the
 * pair was flipped, so this says nothing a player in the room does not know already.
 */
export interface MemorySyncPayload extends MemoryStartedPayload {
  locked: MemoryCardLocked[];
}

/**
 * What the players are told when a game opens or restarts, and the one who joins a room that is playing it.
 * `game` says which one it is: the page of a game ignores the start of any other.
 */
export type GameStartedPayload = SudokuStartedPayload | TakuzuStartedPayload | FlowerFieldStartedPayload | WordSearchStartedPayload | MemoryStartedPayload;

export interface ServerToClientEvents {
  /** Sent to a player who joins, and to everybody each time a vote changes, a voter leaves or the game opens. */
  "lobby-updated": (data: LobbyState) => void;
  /** The game of the room: sent when it opens or restarts, and to whoever joins a room that is playing it. */
  "game-started": (payload: GameStartedPayload) => void;
  "cell-updated": (data: { r: number; c: number; v: number }) => void;
  "player-selected-cell": (payload: { alias: string, r: number | null, c: number | null }) => void;
  "player-disconnected": (alias: string) => void;
  "join-error": (reason: JoinError) => void;
  "game-won": () => void;
  /**
   * A board could not be made: nothing changed, and the players can try again. Sent to the room when it was
   * opening the game it voted for, and to the player who asked for a new board (restart, language).
   */
  "board-failed": () => void;
  "note-toggled": (data: { r: number; c: number; v: number; alias: string | null }) => void;
  /** Cells of the Flower Field that opened or were marked, to everybody in the room, the player who asked included. */
  "flower-field:updated": (data: { cells: FlowerCellChange[] }) => void;
  /** A flag put on a cell, or `alias: null` when it was taken off. */
  "flower-field:flagged": (data: { r: number; c: number; alias: string | null }) => void;
  /** A mine was opened with the option on: where all the mines are, and the one that was opened. */
  "flower-field:lost": (data: { mines: [number, number][]; exploded: [number, number] }) => void;
  /** The option to lose when a mine is opened, as the room has it now. */
  "flower-field:mode": (data: { explosive: boolean }) => void;
  /** A word of the Word Search that somebody found, to everybody in the room, the player who found it included. The last one is followed by `game-won`. */
  "word-search:found": (data: WordSearchFound) => void;
  /** The pending change of the Word Search, or `null` when there is none (it was applied, or the board changed). Sent to everybody when it changes, and to whoever joins while there is one. */
  "word-search:request": (data: WordSearchRequest | null) => void;
  /** A card turned face up, to everybody in the room, the player who flipped it included. */
  "memory:flipped": (data: MemoryCardShown) => void;
  /** The second card was the pair of the first: both stay face up for good. */
  "memory:matched": (data: { indices: [number, number] }) => void;
  /** The second card was another one: both are shown for MEMORY_MISMATCH_MS and then turn, and nobody can flip them until then. Follows the second `memory:flipped`. */
  "memory:mismatched": (data: { indices: [number, number] }) => void;
  /** The player who held this card face up left the room: it turns back. */
  "memory:closed": (data: { index: number }) => void;
  /** Sent only to the player whose `memory:flip` was refused (the card is matched, held, locked, or the game is over): the table as the server has it, so the page drops what its own timers got wrong. */
  "memory:sync": (data: MemorySyncPayload) => void;
  "emote-received": (data: { alias: string; emote: Emote }) => void;
  /** Sent to the player who has just joined: the alias that is theirs in the list of players. */
  "joined-as": (alias: string) => void;
  /** The players in the room, in the order they came, each time somebody comes, leaves or changes color. */
  "players-updated": (data: { players: PlayerProfile[] }) => void;
}

/**
 * Only `join-room` carries a room id: the server remembers the room of each
 * socket (see SocketData), so every other event is implicitly scoped to the
 * room the sender has actually joined.
 */
export interface ClientToServerEvents {
  "join-room": (roomId: string) => void;
  /** The game this player wants the room to open, or `null` to take the vote back. Ignored once a game is open. */
  "vote-game": (game: GameId | null) => void;
  /** Whether this player wants the room to leave its game and go back to the table. Ignored while no game is open. */
  "vote-table": (wantsTable: boolean) => void;
  "cell-update": (data: CellUpdatePayload, acknowledge?: (result: CellUpdateResult) => void) => void;
  /** Which filled cells of the Sudoku are wrong, for the mode that shows it. Answered to the player who asked only. */
  "sudoku:mistakes": (acknowledge: (result: SudokuMistakesResult) => void) => void;
  "select-cell": (payload: SelectCellPayload) => void;
  "restart-game": (difficulty: DifficultyLevel) => void;
  "toggle-note": (data: ToggleNotePayload) => void;
  "flower-field:reveal": (payload: FlowerFieldCellPayload) => void;
  "flower-field:flag": (payload: FlowerFieldCellPayload) => void;
  /** Only until the first cell is open: after that the option changes with a new game. */
  "flower-field:set-mode": (payload: FlowerFieldModePayload) => void;
  /** The two ends of a selection. Nothing comes back when it is not a word: the page only shows what the server says. */
  "word-search:select": (payload: WordSearchSelectPayload) => void;
  /** A new puzzle in another language, with the level the room has. Everybody is told with `game-started`; once a word is found the room is asked first (see `word-search:request`). */
  "word-search:set-language": (payload: WordSearchLanguagePayload) => void;
  /** This player agrees with the change the room is being asked for. Ignored when there is none. */
  "word-search:agree": (payload: WordSearchAgreePayload) => void;
  /** Nothing comes back when the card cannot be flipped: the page only shows what the server says. */
  "memory:flip": (payload: MemoryFlipPayload) => void;
  "send-emote": (emote: Emote) => void;
  "set-color": (color: PlayerColor) => void;
}

/** Per-socket state kept by the server (`socket.data`). */
export interface SocketData {
  /** Stable identity of the player: the id sent by the browser, or the socket id when it sent none. Never sent to other players. */
  playerId: string;
  roomId?: string;
  /**
   * What the other players of the room call this player: random, valid for this room only and the same
   * for every tab of the player. It cannot be used to recognise the player in another room, or to act as them.
   */
  alias?: string;
  /** Where the connection comes from, for the limits per address. Kept in memory only: never sent, never logged. */
  address?: string;
  /** Timestamp (ms) of the last emote accepted from this socket, for the cooldown. */
  lastEmoteAt?: number;
  /** Timestamp (ms) of the last vote accepted from this socket, for the cooldown. */
  lastVoteAt?: number;
}
