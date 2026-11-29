/**
 * Lightweight viewport-aware floating positioning engine with auto-flip,
 * viewport edge clamping, scroll/resize tracking, and optional native Popover API top-layer.
 */

export type FloatingPlacement = 'top' | 'bottom' | 'left' | 'right';
export type FloatingAlign = 'start' | 'center' | 'end';

export interface FloatingPositionOptions {
  placement: FloatingPlacement;
  align?: FloatingAlign;
  offset?: number;
  padding?: number;
}

export interface FloatingPositionResult {
  top: number;
  left: number;
  placement: FloatingPlacement;
}

const OPPOSITE: Record<FloatingPlacement, FloatingPlacement> = {
  top: 'bottom',
  bottom: 'top',
  left: 'right',
  right: 'left',
};

function computeCoords(
  trigger: DOMRect,
  floating: DOMRect,
  placement: FloatingPlacement,
  align: FloatingAlign,
  offset: number,
): { top: number; left: number } {
  let top = 0;
  let left = 0;

  if (placement === 'bottom') {
    top = trigger.bottom + offset;
  } else if (placement === 'top') {
    top = trigger.top - floating.height - offset;
  } else if (placement === 'right') {
    left = trigger.right + offset;
  } else {
    left = trigger.left - floating.width - offset;
  }

  if (placement === 'top' || placement === 'bottom') {
    if (align === 'start') {
      left = trigger.left;
    } else if (align === 'end') {
      left = trigger.right - floating.width;
    } else {
      left = trigger.left + (trigger.width - floating.width) / 2;
    }
  } else {
    if (align === 'start') {
      top = trigger.top;
    } else if (align === 'end') {
      top = trigger.bottom - floating.height;
    } else {
      top = trigger.top + (trigger.height - floating.height) / 2;
    }
  }

  return { top, left };
}

function overflowsMainAxis(
  coords: { top: number; left: number },
  floating: DOMRect,
  placement: FloatingPlacement,
  vw: number,
  vh: number,
  padding: number,
): boolean {
  if (placement === 'bottom') return coords.top + floating.height > vh - padding;
  if (placement === 'top') return coords.top < padding;
  if (placement === 'right') return coords.left + floating.width > vw - padding;
  return coords.left < padding;
}

function availableSpace(
  trigger: DOMRect,
  placement: FloatingPlacement,
  vw: number,
  vh: number,
): number {
  if (placement === 'bottom') return vh - trigger.bottom;
  if (placement === 'top') return trigger.top;
  if (placement === 'right') return vw - trigger.right;
  return trigger.left;
}

export function positionFloating(
  triggerEl: HTMLElement,
  floatingEl: HTMLElement,
  options: FloatingPositionOptions,
): FloatingPositionResult {
  const align = options.align ?? 'center';
  const offset = options.offset ?? 8;
  const padding = options.padding ?? 8;

  const vw = (typeof window !== 'undefined' && window.innerWidth) || 1024;
  const vh = (typeof window !== 'undefined' && window.innerHeight) || 768;

  const triggerRect = triggerEl.getBoundingClientRect();
  const floatRect = floatingEl.getBoundingClientRect();

  let placement = options.placement;
  let coords = computeCoords(triggerRect, floatRect, placement, align, offset);

  if (overflowsMainAxis(coords, floatRect, placement, vw, vh, padding)) {
    const opposite = OPPOSITE[placement];
    const oppositeCoords = computeCoords(triggerRect, floatRect, opposite, align, offset);
    const oppositeOverflows = overflowsMainAxis(
      oppositeCoords,
      floatRect,
      opposite,
      vw,
      vh,
      padding,
    );

    if (
      !oppositeOverflows ||
      availableSpace(triggerRect, opposite, vw, vh) > availableSpace(triggerRect, placement, vw, vh)
    ) {
      placement = opposite;
      coords = oppositeCoords;
    }
  }

  const maxLeft = Math.max(padding, vw - floatRect.width - padding);
  const maxTop = Math.max(padding, vh - floatRect.height - padding);
  const left = Math.min(Math.max(padding, coords.left), maxLeft);
  const top = Math.min(Math.max(padding, coords.top), maxTop);

  floatingEl.style.left = `${Math.round(left)}px`;
  floatingEl.style.top = `${Math.round(top)}px`;
  floatingEl.dataset.placement = placement;

  return { top: Math.round(top), left: Math.round(left), placement };
}

export function showTopLayer(el: HTMLElement | null | undefined) {
  if (!el || typeof el.showPopover !== 'function') return;
  try {
    if (!el.matches(':popover-open')) {
      el.showPopover();
    }
  } catch {
    // Ignore when unsupported or element is not yet connected.
  }
}

export function hideTopLayer(el: HTMLElement | null | undefined) {
  if (!el || typeof el.hidePopover !== 'function') return;
  try {
    if (el.matches(':popover-open')) {
      el.hidePopover();
    }
  } catch {
    // Ignore when already closed or unsupported.
  }
}

/**
 * Starts tracking viewport resize & ancestor scroll events to keep a floating element anchored.
 * Returns a cleanup function that detaches all listeners.
 */
export function startFloatingAutoUpdate(
  triggerEl: HTMLElement,
  floatingEl: HTMLElement,
  getOptions: () => FloatingPositionOptions,
): () => void {
  const update = () => {
    positionFloating(triggerEl, floatingEl, getOptions());
  };

  update();

  if (typeof window === 'undefined') return () => {};

  window.addEventListener('resize', update, { passive: true });
  window.addEventListener('scroll', update, { passive: true, capture: true });

  return () => {
    window.removeEventListener('resize', update);
    window.removeEventListener('scroll', update, true);
  };
}
