/**
 * Hover cards. A trigger `[data-hovercard]` names its native popover card either with
 * `popovertarget` (a button: click/tap toggles it, e.g. ProjectRef) or with `data-card` (a
 * link: click follows the link, only hover and keyboard focus show the card, e.g. OrgRef).
 * A mouse hover opens the card after OPEN_DELAY; leaving trigger and card closes it after
 * CLOSE_DELAY. While a card is open or was closed less than WARM ms ago, the next one opens
 * at once, so moving from one name to the next feels direct, while just passing over the page
 * opens nothing. Esc and a click outside close it (popover="auto"). Positioning: Floating UI.
 * Safe to call more than once.
 */
import { computePosition, autoUpdate, offset, flip, shift } from '@floating-ui/dom';

/** Hover intent: long enough to skip a pointer passing by, short enough to feel quick. */
const OPEN_DELAY = 300;
const CLOSE_DELAY = 150;
const WARM = 400;
/** When the last card closed (0 while one is open), for the warm-up. */
let lastClose = -Infinity;

/** Wires every hover-card trigger on the page that isn't wired yet. No arguments, no return. */
export function initHoverCards() {
  for (const trigger of document.querySelectorAll<HTMLElement>('[data-hovercard]:not([data-hc-ready])')) {
    trigger.dataset.hcReady = '';
    const isLink = trigger.hasAttribute('data-card');
    const card = document.getElementById(trigger.getAttribute(isLink ? 'data-card' : 'popovertarget')!) as HTMLElement;
    let openTimer = 0, closeTimer = 0;
    let stop: (() => void) | undefined;

    const place = () =>
      computePosition(trigger, card, { strategy: 'fixed', placement: 'bottom-start', middleware: [offset(6), flip(), shift({ padding: 8 })] })
        .then(({ x, y }) => Object.assign(card.style, { left: `${x}px`, top: `${y}px` }));
    const show = () => { if (!card.matches(':popover-open')) card.showPopover(); };
    const hide = () => { if (card.matches(':popover-open')) card.hidePopover(); };

    card.addEventListener('toggle', (e) => {
      const open = (e as ToggleEvent).newState === 'open';
      trigger.toggleAttribute('data-open', open);
      lastClose = open ? 0 : performance.now();
      if (open) stop = autoUpdate(trigger, card, place);
      else { stop?.(); stop = undefined; }
    });

    // Hover only for a real mouse; touch and pen use the click (toggle or link).
    const enter = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse') return;
      clearTimeout(closeTimer);
      if (card.matches(':popover-open')) return;
      const warm = lastClose === 0 || performance.now() - lastClose < WARM;
      openTimer = window.setTimeout(show, warm ? 0 : OPEN_DELAY);
    };
    const leave = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse') return;
      clearTimeout(openTimer);
      closeTimer = window.setTimeout(hide, CLOSE_DELAY);
    };
    for (const el of [trigger, card]) { el.addEventListener('pointerenter', enter); el.addEventListener('pointerleave', leave); }

    // Links: keyboard focus shows the card too (a button opens it with Enter instead).
    if (isLink) {
      trigger.addEventListener('focus', () => { if (trigger.matches(':focus-visible')) show(); });
      trigger.addEventListener('blur', (e) => { if (!card.contains(e.relatedTarget as Node)) hide(); });
    }
  }
}
