/**
 * The Doomsday countdown, hidden until a visitor says the word in the Ask
 * widget.
 *
 * The flag lives in sessionStorage, not localStorage: a visitor who summoned
 * Doom keeps the section while they browse that session, and a later visit
 * starts clean. A window event keeps the widget and the section in step, so
 * neither owns the other.
 */

const FLAG = 'yh-doomsday-unlocked';
const EVENT = 'yh:doomsday';

/** Midnight in Jakarta, 16 December 2026. */
export const DOOMSDAY_TARGET = new Date('2026-12-16T00:00:00+07:00');

export function isDoomsdayUnlocked(): boolean {
  try {
    return window.sessionStorage.getItem(FLAG) === '1';
  } catch {
    // Storage can be blocked, for example in a private window with site data
    // turned off. The section then simply stays hidden.
    return false;
  }
}

export function setDoomsdayUnlocked(unlocked: boolean): void {
  try {
    if (unlocked) window.sessionStorage.setItem(FLAG, '1');
    else window.sessionStorage.removeItem(FLAG);
  } catch {
    // Nothing to save; the event below still updates the open page.
  }

  window.dispatchEvent(new Event(EVENT));
}

/** Returns the unsubscribe function, so an effect can clean up after itself. */
export function onDoomsdayChange(listener: () => void): () => void {
  window.addEventListener(EVENT, listener);
  return () => window.removeEventListener(EVENT, listener);
}

/**
 * Scrolls the section into view.
 *
 * The caller often unlocks and scrolls in the same tick, before React has
 * mounted the section, so this retries on the next frames instead of giving up
 * on the first miss.
 */
export function scrollToDoomsday(): void {
  const deadline = performance.now() + 2000;

  const attempt = () => {
    const section = document.getElementById('doomsday-countdown');

    if (section) {
      section.scrollIntoView({ behavior: 'smooth', block: 'center' });
      return;
    }

    if (performance.now() < deadline) requestAnimationFrame(attempt);
  };

  requestAnimationFrame(attempt);
}
