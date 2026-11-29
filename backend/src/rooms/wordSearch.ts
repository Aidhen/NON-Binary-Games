import { generateWordSearch, isSolved, resolveSelection } from "@nbg/shared";
import type { DifficultyLevel, WordSearchCell, WordSearchChange, WordSearchRequest, WordSearchFound, WordSearchStartedPayload } from "@nbg/shared";
import type { RoomGame, RoomState, WordSearchGame } from "./roomStore";
import { FORBIDDEN } from "./wordSearchBlocklist";

/** `previous` is the game the room was playing: the language is a choice of the table, so it stays. The first one is English. */
export const createWordSearch = (difficulty: DifficultyLevel, previous?: RoomGame): WordSearchGame => {
  const language = previous?.id === 'word-search' ? previous.language : 'en';
  return { id: 'word-search', difficulty, language, puzzle: generateWordSearch(difficulty, language, FORBIDDEN), found: new Map(), status: 'playing' };
};

const foundList = (game: WordSearchGame): WordSearchFound[] =>
  [...game.found].map(([word, { alias, from, to }]) => ({ word, alias, from, to }));

/** What the players are told about the game. The placements are not here: only the words found say where they lie. Nor is the hidden word: only how long it is. */
export const wordSearchStarted = (game: WordSearchGame): WordSearchStartedPayload => ({
  game: 'word-search',
  size: game.puzzle.size,
  difficulty: game.difficulty,
  language: game.language,
  grid: game.puzzle.grid,
  // Alphabetical, so that the list says nothing about where the words lie (the placements come in the order they were laid).
  words: game.puzzle.placements.map(placement => placement.word).sort((a, b) => a.localeCompare(b)),
  hiddenLength: game.puzzle.hidden.word.length,
  found: foundList(game),
});

export interface SelectionResult {
  found: WordSearchFound;
  won: boolean;
}

/** Applies a selection. Returns null when the move does not apply: not a word, a word already found, or a game that is over. */
export const selectWord = (game: WordSearchGame, from: WordSearchCell, to: WordSearchCell, alias: string): SelectionResult | null => {
  if (game.status !== 'playing') return null;

  const placement = resolveSelection(game.puzzle, new Set(game.found.keys()), from, to);
  if (!placement) return null;

  // The ends come from the placement, not from the client: the same word is always told the same way.
  const start = { r: placement.r, c: placement.c };
  const end = { r: placement.r + placement.dr * (placement.word.length - 1), c: placement.c + placement.dc * (placement.word.length - 1) };
  game.found.set(placement.word, { alias, from: start, to: end });

  const won = isSolved(game.puzzle, new Set(game.found.keys()));
  if (won) game.status = 'won';
  return { found: { word: placement.word, alias, from: start, to: end }, won };
};

/** Whether replacing the puzzle would throw away something: a word is found and the game is not over. Before that, and after the win, a new puzzle needs nobody's yes. */
export const needsAgreement = (game: WordSearchGame): boolean => game.status === 'playing' && game.found.size > 0;

export const sameChange = (a: WordSearchChange, b: WordSearchChange): boolean =>
  a.kind === 'restart' ? b.kind === 'restart' && a.difficulty === b.difficulty : b.kind === 'language' && a.language === b.language;

/** Whether `playerId` replaced the pending request with a different one less than `cooldownMs` ago. */
export const replacedTooSoon = (room: RoomState, playerId: string, change: WordSearchChange, now: number, cooldownMs: number): boolean => {
  const pending = room.wordSearchRequest;
  if (!pending || sameChange(pending.change, change)) return false;

  const last = room.wordSearchReplacedAt.get(playerId);
  return last !== undefined && now - last < cooldownMs;
};

/** Records that `playerId` asks for `change`. The same change again counts as a yes; another one replaces the pending one. */
export const askForChange = (room: RoomState, playerId: string, change: WordSearchChange, now: number) => {
  const pending = room.wordSearchRequest;
  if (pending && sameChange(pending.change, change)) pending.agree.add(playerId);
  else {
    // Only a replacement counts: the first question of a room is free. One entry per player, pruned when they leave.
    if (pending) room.wordSearchReplacedAt.set(playerId, now);
    room.wordSearchRequest = { change, by: playerId, agree: new Set([playerId]) };
  }
};

/** Whether more than half of the players in the room want the pending change, counted like the votes of the table (see `wantsTable`). */
export const isAgreed = (room: RoomState): boolean => {
  if (!room.wordSearchRequest) return false;
  let count = 0;
  for (const playerId of room.wordSearchRequest.agree) if (room.players.has(playerId)) count += 1;
  return count * 2 > room.players.size;
};

/** What everybody in the room is told: by alias, never by player id. Null when nothing is pending. */
export const snapshotRequest = (room: RoomState): WordSearchRequest | null => {
  const pending = room.wordSearchRequest;
  const by = pending && room.players.has(pending.by) ? room.aliases.get(pending.by) : undefined;
  if (!pending || !by) return null;

  return {
    change: pending.change,
    by,
    agree: [...pending.agree].flatMap((playerId) => {
      const alias = room.aliases.get(playerId);
      return alias && room.players.has(playerId) ? [alias] : [];
    }),
  };
};
