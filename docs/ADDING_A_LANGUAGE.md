# Adding a language

The language of the interface and the language of a Word Search puzzle are two separate choices, kept apart on purpose: a table can read the site in Italian and play a puzzle in French. The first is a choice of the page (state in the browser tab, nothing stored), the second a choice of the room, kept by the server in the game. A new language can be one of them or both. French (`fr`) was the third one: search the repo for `fr` to see each step done.

## The interface

1. `frontend/src/lib/i18n/TranslationContext.tsx`: add the code to the `Language` type and the dictionary to `dictionaries`.
2. `frontend/src/locales/<code>.ts`: every key of `en.ts`, with the same shape (it is typed as `Translations`, so a missing key does not compile). The same `{placeholders}` as English: `locales.test.ts` checks keys and placeholders, and the names of the emotes. Where the language needs it, the order of the words and the gender of the animals are in the dictionary (`players.nameFormat`, `players.animals.*.gender`).
3. `frontend/src/locales/diary.ts`: each entry carries one text per language (`DiaryEntry`), so it stops compiling until all are written (rules in `docs/DIARY.md`).
4. `frontend/src/app/components/ui/LanguageSelector.tsx`: one option, with the name of the language in that language (whoever cannot read the current one must still find theirs).
5. Tests that list the languages: `locales.test.ts`, `playerNames.test.ts`, `diary/page.test.tsx`.

## The Word Search

1. `shared/src/games/word-search/types.ts`: add the code to `WORD_LANGUAGES`. The schema, the server and the picker of the game follow, and so does every test that loops over the languages.
2. `shared/src/games/word-search/words/<code>.ts` and `words/index.ts`: the word list, 4 to 10 letters, at least 300 words and 20 of each length (`words.test.ts` checks it). Everyday, kind words.
3. The alphabet of the grid is A-Z for every language, and there is no random filler: a puzzle is packed with the words of the list, so the letters of a grid are the letters of the words. A language written with more letters (accents, Ç, Ñ, Ü, ß) is normalised in the list, as the paper puzzles of that language do (French: ECOLE for ÉCOLE, OEUF for ŒUF). A language that cannot do without them would need the grid, the keyboard and the schemas to learn a wider alphabet first: that is a separate decision.
4. `backend/src/rooms/wordSearchBlocklist.ts`: the words a grid must never spell by chance, in that language, in the same A-Z alphabet and scrambled with ROT13 (see the file). The generator gets the lists of every language together, because a player of any of them can read the grid. `wordSearchBlocklist.test.ts` checks that no word of any list hides a blocklisted word (it caught SALOPETTE and SALOPE in French).
5. `frontend/src/app/components/word-search/languageNames.ts`: the name of the language, in itself.
6. The room texts that name the languages (`gamesPage.wordSearch.rule4` in each locale).

## What it costs

A language adds one table of words per level to the generator cache (`generator.ts`): five tables, about 60 ms each at warm-up and a few hundred KB each in memory. The cache is bounded by languages × levels, and it is built when the server starts.
