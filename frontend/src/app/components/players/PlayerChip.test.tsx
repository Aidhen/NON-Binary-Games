import { render, screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import type { PlayerProfile } from '@nbg/shared';
import { TranslationProvider } from '@/lib/i18n/TranslationContext';
import { PlayerChip } from './PlayerChip';

const koala: PlayerProfile = { alias: 'aaaaaaaaaaaa', animal: 'koala', color: 'red' };

const setup = (props: Partial<React.ComponentProps<typeof PlayerChip>> = {}) =>
  render(
    <TranslationProvider>
      <PlayerChip profile={koala} name="Red Koala" isSelf isHighlighted={false} expanded={false} label="Red Koala (you)" onClick={vi.fn()} {...props} />
    </TranslationProvider>,
  );

describe('PlayerChip', () => {
  describe('as a head', () => {
    it('tags the own head with "you" on a paper pill, so that the cue does not depend on the ring or the background', () => {
      setup({ compact: true });

      const tag = screen.getByText('you');
      expect(tag).toHaveAttribute('aria-hidden', 'true');
      expect(tag).toHaveClass('rounded-full', 'bg-[var(--paper)]');
    });

    it('has no tag on the head of somebody else', () => {
      setup({ compact: true, isSelf: false, label: 'Show where Red Koala is playing' });

      expect(screen.queryByText('you')).not.toBeInTheDocument();
    });
  });

  it('keeps the tag as plain text next to the name in the full chip', () => {
    setup();

    expect(screen.getByRole('button', { name: 'Red Koala (you)' })).toHaveTextContent('Red Koalayou');
  });
});
