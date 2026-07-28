/**
 * One global pointer listener for the whole page.
 *
 * The cursor, the spotlight, the hero network and the constellation all need
 * pointer position. Registering four listeners means four handlers per frame;
 * this registers one and fans out to subscribers, who are expected to do
 * nothing heavier than writing a ref or a motion value.
 */

export type PointerState = {
  /** Viewport coordinates in CSS pixels. */
  x: number;
  y: number;
  /** Position normalised to -1..1 from the viewport centre. */
  nx: number;
  ny: number;
  /** False until the pointer has moved at least once. */
  active: boolean;
};

const state: PointerState = { x: 0, y: 0, nx: 0, ny: 0, active: false };
const subscribers = new Set<(s: PointerState) => void>();
let attached = false;

function handleMove(e: PointerEvent) {
  // Coarse pointers (touch) drive scroll, not hover effects.
  if (e.pointerType === "touch") return;
  state.x = e.clientX;
  state.y = e.clientY;
  state.nx = (e.clientX / window.innerWidth) * 2 - 1;
  state.ny = (e.clientY / window.innerHeight) * 2 - 1;
  state.active = true;
  for (const fn of subscribers) fn(state);
}

function handleLeave() {
  state.active = false;
  for (const fn of subscribers) fn(state);
}

export function subscribePointer(fn: (s: PointerState) => void): () => void {
  subscribers.add(fn);
  if (!attached && typeof window !== "undefined") {
    attached = true;
    window.addEventListener("pointermove", handleMove, { passive: true });
    document.addEventListener("pointerleave", handleLeave);
  }
  return () => {
    subscribers.delete(fn);
    if (subscribers.size === 0 && attached) {
      attached = false;
      window.removeEventListener("pointermove", handleMove);
      document.removeEventListener("pointerleave", handleLeave);
    }
  };
}

export function getPointer(): Readonly<PointerState> {
  return state;
}
