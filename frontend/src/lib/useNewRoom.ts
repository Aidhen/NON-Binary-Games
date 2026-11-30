import { useCallback } from 'react';
import { useRouter } from 'next/navigation';

// The rooms this page opened, in memory only: nothing is stored in the browser, so a reload forgets them.
const createdHere = new Set<string>();

/** Whether this page opened the room (as opposed to a link somebody sent). */
export const wasCreatedHere = (roomId: string): boolean => createdHere.has(roomId);

/**
 * Opens a new room. The room only exists on the server once this browser joins it, so "creating" one is
 * choosing an address nobody can guess and going there.
 */
export function useNewRoom() {
  const router = useRouter();
  return useCallback(() => {
    const roomId = crypto.randomUUID();
    createdHere.add(roomId);
    router.push(`/play/${roomId}`);
  }, [router]);
}
