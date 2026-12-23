'use client';
import { Analytics } from '@vercel/analytics/next';

// The address of a game is what lets people in: it must not end up in the statistics.
export const hideRoomId = (url: string): string => url.replace(/\/play\/[^/?#]+/, '/play/[roomId]');

export function SafeAnalytics() {
  return <Analytics beforeSend={(event) => ({ ...event, url: hideRoomId(event.url) })} />;
}
