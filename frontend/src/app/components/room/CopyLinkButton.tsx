'use client';
import { useEffect, useRef, useState } from 'react';
import { TilesArt } from '@nbg/art';
import { cn } from '@/lib/utils';
import { useTranslation } from '@/lib/i18n/TranslationContext';

export const COPIED_MS = 2000;

/**
 * Copies the address of the page: the link of the room is what lets the others in. One tap, and the button
 * says that it worked for a moment.
 */
export function CopyLinkButton({ className }: Readonly<{ className?: string }>) {
  const { t } = useTranslation();
  const [copied, setCopied] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);

  useEffect(() => () => clearTimeout(timer.current), []);

  const copyInviteLink = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href);
      setCopied(true);
      clearTimeout(timer.current);
      timer.current = setTimeout(() => setCopied(false), COPIED_MS);
    } catch (err) {
      console.error('Failed to copy text: ', err);
    }
  };

  return (
    <button
      type="button"
      onClick={copyInviteLink}
      className={cn(
        "shrink-0 cursor-pointer whitespace-nowrap rounded-[var(--radius-control)] px-3.5 py-2 text-sm font-bold",
        "bg-[var(--title-text)] text-[var(--paper)] transition-transform duration-150 active:translate-y-0.5 motion-reduce:transition-none",
        className
      )}
    >
      <span className="flex items-center gap-1.5">
        {/* Both labels take the same cell, so the button keeps the width of the longer one: a shorter "Copied!"
            would make the row around it fold differently for two seconds. Only the one that is meant shows. */}
        <span className="grid justify-items-center">
          <span aria-hidden={copied} className={cn('col-start-1 row-start-1', copied && 'invisible')}>{t('sudoku.copyLink')}</span>
          <span aria-hidden={!copied} className={cn('col-start-1 row-start-1', !copied && 'invisible')}>{`${t('sudoku.copied')}!`}</span>
        </span>
        {/* The tiles bump into each other while the button says it worked. */}
        <TilesArt halo motion="snappy" go={copied} className="size-6" />
      </span>
    </button>
  );
}
