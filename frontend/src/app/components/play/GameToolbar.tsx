'use client';
import type { ReactNode } from 'react';
import type { DifficultyLevel } from '@nbg/shared';
import { useTranslation } from '@/lib/i18n/TranslationContext';

interface GameToolbarProps {
  difficulty: DifficultyLevel;
  isSettingsOpen: boolean;
  onToggleSettings: () => void;
  /** The players, as heads, at the start of the row. */
  heads?: ReactNode;
}

/** The row above the board of every game: the level being played, and the button that opens and closes its settings. */
export function GameToolbar({ difficulty, isSettingsOpen, onToggleSettings, heads }: Readonly<GameToolbarProps>) {
  const { t } = useTranslation();

  return (
    <div className="flex w-full items-center justify-between gap-x-2 gap-y-2 has-[li:nth-child(4)]:flex-wrap">
      {/* From four players on the heads take a row of their own instead of pushing the settings out. */}
      {heads && <div className="has-[li:nth-child(4)]:basis-full">{heads}</div>}
      {/* A label, not a button: only the settings are pressed. */}
      <p className="mr-auto whitespace-nowrap text-xs sm:text-sm font-bold uppercase tracking-wider text-[var(--subtitle-text)]">
        {t('sudoku.mode')}: {t(`sudoku.${difficulty}`)}
      </p>
      <button
        onClick={onToggleSettings}
        aria-expanded={isSettingsOpen}
        className="cursor-pointer rounded-full bg-[var(--paper)] px-3 py-1.5 sm:px-4 text-[var(--subtitle-text)] hover:text-[var(--title-text)] text-sm font-bold uppercase shadow-[var(--shadow-paper-sm)] transition-colors"
      >
        {isSettingsOpen ? t('sudoku.closeSettings') : t('sudoku.settings')}
      </button>
    </div>
  );
}
