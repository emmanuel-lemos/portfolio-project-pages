/**
 * Page scrolling, set up once per page.
 *
 * Wheel and trackpad: Lenis eases native scroll (lerp) so a wheel notch glides instead of jumping,
 * close to the reference site's feel. Touch keeps the device's native scrolling, and keyboard keys
 * (Page Up/Down, Home/End, arrows, Space) scroll natively; Lenis follows those positions. With
 * `prefers-reduced-motion: reduce`, Lenis never starts and everything is native.
 *
 * In-page links: one handler for every `a[href^="#"]`. It scrolls to the section below the sticky
 * header, records the hash with pushState (so back/forward and the language switch keep working)
 * and moves focus to the section, as a native anchor jump would.
 */
import Lenis from 'lenis';
import 'lenis/dist/lenis.css';

const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
let lenis: Lenis | null = null;
const sections = [...document.querySelectorAll<HTMLElement>('[data-section]')];
const nativeAreas = 'dialog, [popover], [data-lenis-prevent]';
let gestureStart: number | null = null;
let settledY = window.scrollY;

function startLenis() {
  if (lenis || reducedMotion.matches) return;
  lenis = new Lenis({
    autoRaf: true,
    smoothWheel: true,
    syncTouch: false,
    lerp: 0.08,
    wheelMultiplier: 0.9,
    anchors: false,
    // Dialogs and popovers keep native behavior, so their own scroll locks still hold.
    prevent: (node) => node.closest(nativeAreas) !== null,
  });
}

function stopLenis() {
  lenis?.destroy();
  lenis = null;
}

reducedMotion.addEventListener('change', () => (reducedMotion.matches ? stopLenis() : startLenis()));
startLenis();

/*
 * Anchor scrolls are announced so the auto-hiding header stays visible during them: sections are
 * offset by the header height, so the header must be there when the destination arrives.
 */
const announce = (state: 'start' | 'end') => document.dispatchEvent(new CustomEvent('anchorscroll', { detail: state }));

// Ends the anchor scroll in flight, if any (once).
let endAnchor: (() => void) | null = null;

function scrollToSection(target: HTMLElement) {
  gestureStart = null;
  endAnchor?.();
  announce('start');
  const end = () => {
    if (endAnchor !== end) return;
    endAnchor = null;
    announce('end');
  };
  endAnchor = end;
  // Both paths honor the sections' `scroll-margin-top` (the header height): Lenis reads it itself.
  if (lenis) lenis.scrollTo(target, { onComplete: end });
  else {
    target.scrollIntoView({ behavior: reducedMotion.matches ? 'auto' : 'smooth', block: 'start' });
    window.addEventListener('scrollend', end, { once: true });
    setTimeout(end, 1200); // browsers without `scrollend`, or no scroll needed
  }

  if (!target.hasAttribute('tabindex')) target.setAttribute('tabindex', '-1');
  target.focus({ preventScroll: true });
}

/*
 * The reader takes over. A wheel or touch during an anchor scroll replaces it (Lenis then never
 * calls `onComplete`), so it ends there. And while Lenis glides (a wheel notch, an anchor scroll)
 * it rewrites the position every frame, which would undo a native scroll started meanwhile: a
 * scroll key, focus moving into view, back/forward restoring a position. A key press or a history
 * step first stops the glide where it is, then the browser scrolls as usual.
 */
const takeOver = () => endAnchor?.();
const stopGlide = () => {
  gestureStart = null;
  takeOver();
  if (lenis?.isScrolling === 'smooth') lenis.reset();
};
function trackGesture(event: WheelEvent | TouchEvent) {
  takeOver();
  if ((event.target instanceof Element && event.target.closest(nativeAreas)) ||
      (event instanceof WheelEvent ? event.ctrlKey || Math.abs(event.deltaX) >= Math.abs(event.deltaY) : event.touches.length !== 1)) {
    gestureStart = null;
    return;
  }
  // Native wheel scrolling may have moved on the compositor before this event arrives.
  gestureStart ??= settledY;
}

window.addEventListener('pointerdown', () => { gestureStart = null; }, { passive: true });
window.addEventListener('wheel', trackGesture, { passive: true });
window.addEventListener('touchmove', trackGesture, { passive: true });

// Both native touch momentum and Lenis wheel easing report scrollend. Only settle
// a user gesture near an entry it approached; the next small gesture can leave it.
window.addEventListener('scrollend', (event) => {
  if (event.target !== window && event.target !== document) return;
  settledY = window.scrollY;
  if (gestureStart === null) return;
  const start = gestureStart;
  gestureStart = null;
  const y = window.scrollY;
  const direction = Math.sign(y - start);
  let distance = Math.min(window.innerHeight * 0.14, 120);
  let destination: HTMLElement | undefined;
  for (const section of sections) {
    const gap = section.getBoundingClientRect().top - parseFloat(getComputedStyle(section).scrollMarginTop);
    if (Math.abs(gap) < distance && (y + gap - start) * direction > 2) {
      distance = Math.abs(gap);
      destination = section;
    }
  }
  if (!destination || distance < 2) return;
  if (lenis) lenis.scrollTo(destination, { lerp: 0.15 });
  else destination.scrollIntoView({ behavior: 'instant', block: 'start' });
});
window.addEventListener('popstate', stopGlide);
window.addEventListener('keydown', (event) => {
  if (!event.defaultPrevented && !['Shift', 'Control', 'Alt', 'Meta'].includes(event.key)) stopGlide();
});

document.addEventListener('click', (event) => {
  if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
  const link = (event.target as Element).closest<HTMLAnchorElement>('a[href^="#"]');
  if (!link) return;
  const id = decodeURIComponent(link.hash.slice(1));
  const target = id ? document.getElementById(id) : null;
  if (!target) return;

  event.preventDefault();
  // The entry is pushed before scrolling, so the one left behind keeps the reader's position for Back.
  if (location.hash !== link.hash) history.pushState(null, '', link.hash);
  scrollToSection(target);
});
