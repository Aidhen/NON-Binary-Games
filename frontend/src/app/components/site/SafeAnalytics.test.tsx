import { render } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import { hideRoomId, SafeAnalytics } from './SafeAnalytics';

const analytics = vi.fn();

vi.mock('@vercel/analytics/next', () => ({
  Analytics: (props: unknown) => {
    analytics(props);
    return null;
  },
}));

describe('hideRoomId', () => {
  it('removes the room code from the address', () => {
    expect(hideRoomId('https://example.com/play/abc-123?x=1')).toBe('https://example.com/play/[roomId]?x=1');
  });

  it('leaves the other pages as they are', () => {
    expect(hideRoomId('https://example.com/privacy')).toBe('https://example.com/privacy');
  });
});

describe('SafeAnalytics', () => {
  it('hides the room code from what is sent', () => {
    render(<SafeAnalytics />);

    const { beforeSend } = analytics.mock.calls[0][0];
    expect(beforeSend({ type: 'pageview', url: 'https://example.com/play/abc-123' })).toEqual({ type: 'pageview', url: 'https://example.com/play/[roomId]' });
  });
});