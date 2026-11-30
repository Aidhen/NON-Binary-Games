import { useState } from 'react';
import { wasCreatedHere } from './useNewRoom';

/**
 * Whether the player came by a link and found nobody: decided once, at the first answer of the room (exactly one
 * player, and this page did not open the room). It ends for good when a second player shows up, so it never
 * appears because a partner left in the middle of the evening, nor while the join is still pending.
 */
export function useArrivedAlone(roomId: string, ready: boolean, playerCount: number): boolean {
  const [state, setState] = useState<{ roomId: string; alone: boolean } | null>(null);

  // Adjusted while rendering, not in an effect, so that the first frame after the answer is already the right one.
  let next = state;
  if (state?.roomId !== roomId) next = ready && playerCount > 0 ? { roomId, alone: playerCount === 1 && !wasCreatedHere(roomId) } : null;
  else if (state.alone && playerCount > 1) next = { roomId, alone: false };
  if (next !== state) setState(next);

  return next?.roomId === roomId && next.alone;
}
