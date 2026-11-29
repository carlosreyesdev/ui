const activeLocks = new Set<object>();
let savedOverflow = '';

/**
 * Reference-counted document scroll lock for modal overlays.
 * Restores the previous `overflow` style once all active locks are released.
 */
export function lockScroll(owner: object) {
  if (typeof document === 'undefined' || activeLocks.has(owner)) return;
  if (activeLocks.size === 0) {
    savedOverflow = document.documentElement.style.overflow;
    document.documentElement.style.overflow = 'hidden';
  }
  activeLocks.add(owner);
}

/** Releases a previously acquired scroll lock for `owner`. */
export function unlockScroll(owner: object) {
  if (typeof document === 'undefined' || !activeLocks.delete(owner)) return;
  if (activeLocks.size === 0) {
    document.documentElement.style.overflow = savedOverflow;
    savedOverflow = '';
  }
}
