export interface HorizontalDragState {
  isDown: boolean;
  startX: number;
  scrollLeft: number;
  moved: boolean;
}

export function createInitialDragState(): HorizontalDragState {
  return {
    isDown: false,
    startX: 0,
    scrollLeft: 0,
    moved: false,
  };
}

/**
 * Translates vertical mouse-wheel scrolling into horizontal scroll when the
 * element overflows horizontally and has not hit the start/end boundary.
 */
export function attachHorizontalWheelScroll(el: HTMLElement): () => void {
  const handleWheel = (e: WheelEvent) => {
    if (el.scrollWidth <= el.clientWidth) return;
    if (Math.abs(e.deltaY) <= Math.abs(e.deltaX)) return;

    const atStart = el.scrollLeft <= 0;
    const atEnd = el.scrollLeft >= el.scrollWidth - el.clientWidth - 1;
    if ((e.deltaY < 0 && atStart) || (e.deltaY > 0 && atEnd)) return;

    e.preventDefault();
    el.scrollLeft += e.deltaY;
  };

  el.addEventListener("wheel", handleWheel, { passive: false });
  return () => el.removeEventListener("wheel", handleWheel);
}

export function beginHorizontalDrag(
  el: HTMLElement,
  pageX: number,
  state: HorizontalDragState
): void {
  state.isDown = true;
  state.startX = pageX - el.offsetLeft;
  state.scrollLeft = el.scrollLeft;
  state.moved = false;
}

export function moveHorizontalDrag(
  el: HTMLElement,
  pageX: number,
  state: HorizontalDragState,
  thresholdPx = 5
): void {
  if (!state.isDown) return;
  const x = pageX - el.offsetLeft;
  const walk = x - state.startX;
  if (Math.abs(walk) > thresholdPx) {
    state.moved = true;
  }
  el.scrollLeft = state.scrollLeft - walk;
}

export function endHorizontalDrag(state: HorizontalDragState): void {
  state.isDown = false;
}
