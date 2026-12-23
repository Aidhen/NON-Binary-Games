import { describe, expect, it } from 'vitest';
import { hideRoomId } from './SafeAnalytics';

describe('hideRoomId', () => {
  it('removes the room code from the address', () => {
    expect(hideRoomId('https://example.com/play/abc-123?x=1')).toBe('https://example.com/play/[roomId]?x=1');
  });

  it('leaves the other pages as they are', () => {
    expect(hideRoomId('https://example.com/privacy')).toBe('https://example.com/privacy');
  });
});
