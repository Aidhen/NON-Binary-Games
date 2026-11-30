# Adding a game

A checklist of every place a game touches. Memory (the last one added) is the closest example to follow: search the repo for `memory` to see each step done. Tests sit next to their file.

## Contract and engine (`shared/`)

1. `shared/src/games.ts`: add the id to `GAME_IDS`. The server accepts votes for it from then on, and the places below that are typed by `GameId` stop compiling until they know the game.
2. `shared/src/games/<game>/`: types, generator, validator (pure logic, with unit tests) and an `index.ts`; export it from `shared/src/index.ts`.
3. `shared/src/schemas.ts`: one zod schema for every event a client sends for this game (only what the client names, never a room id), its inferred type, and the entry in `shared/src/index.ts`'s `ClientToServerEvents`. Bounds that depend on state (board size, fixed cells) are checked by the handler, not here. Test the schema in `schemas.test.ts` with the garbage cases.
4. `shared/src/index.ts`: a `<Game>StartedPayload` (what a player is told when the game opens or they join: never the solution or the hidden cards), add it to `GameStartedPayload`, and the events the server sends in `ServerToClientEvents`.

## Server (`backend/`)

5. `backend/src/rooms/roomStore.ts`: the state of the game (`<Game>Game`, with `id`), added to `RoomGame`. Say what bounds it and how it is cleaned.
6. `backend/src/rooms/<game>.ts`: create the state, build the started payload, apply a move (returns null when it does not apply), with unit tests.
7. `backend/src/sockets/event.ts`: an entry in `createGame` and in `gameStarted` (both are typed per game id, so they fail to compile until added), `makesBoardOnStart` if making the game is cheap (a shuffle) or free, a `getCurrent<Game>` helper, and each handler through `safeHandler(schema, handler, allowEvent)`. Act on `socket.data.roomId`. Check what happens when a player leaves (`removePlayer`).
8. `backend/src/feedback/feedbackText.ts`: the name of the game for the feedback form.
9. `backend/src/sockets/<game>.test.ts`: real sockets. The rejection paths (invalid payload, out of range, wrong game, rate limit), a join mid-game, a restart, a win, the player who leaves. Wait on the client you listen to, never on another one.

## Client (`frontend/`)

10. `frontend/src/app/components/<game>/`: the container (registers its listeners in an effect and removes the same functions) and its board; both with Testing Library tests.
11. `frontend/src/app/components/games/registry.ts`: the entry (`id`, `titleKey`, `Cover`, players, lazy `Game`). The table and the room are built from the list.
12. `frontend/src/app/components/games/covers/<Game>Cover.tsx`, `GamePreview.tsx` (preview in the carousel) and `guides.ts` (how to play).
13. `frontend/src/app/components/games/boardStyles.ts`: the shared box or sizes of the board, when it has its own.
14. `frontend/src/app/components/play/DifficultyPicker.tsx`: the labels of the levels, if the game names them differently (`labelOf`).
15. `frontend/src/locales/en.ts`, `it.ts` and `fr.ts`: every visible string, in all three. `locales.test.ts` fails when a language lacks a key.
16. `frontend/src/locales/diary.ts`: an entry for the news (rules in `docs/DIARY.md`).
17. Privacy page (`frontend/src/app/privacy/`) when the game keeps something new in the browser or on the server.

## Before the PR

- `npm run typecheck`; the owner runs the tests and lint (see CLAUDE.md).
- `CLAUDE.md`: the list of games in the intro and the folders in Layout.
- README "Current Status" and the version (a new game raises MINOR, see CLAUDE.md).
