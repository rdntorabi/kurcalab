/**
 * The few movements that need a script. Everything here answers something the visitor does,
 * and stands still with "reduce motion". Timings and curves are the ones in src/styles/tokens.css.
 */
const still = matchMedia('(prefers-reduced-motion: reduce)');
const EASE_OUT = 'cubic-bezier(0.22, 1, 0.36, 1)';

/** New text fades up into its place. */
export function rise(el: Element) {
  if (still.matches) return;
  el.animate([{ opacity: 0, transform: 'translateY(4px)' }, {}], { duration: 200, easing: EASE_OUT });
}

/** A number rolls to its new value: up when it grows, down when it gets smaller. The element must be a block. */
export function roll(el: HTMLElement, text: string) {
  if (el.textContent === text) return;
  const grows = parseInt(text, 10) > parseInt(el.textContent ?? '', 10);
  el.textContent = text;
  if (still.matches) return;
  el.animate([{ opacity: 0, filter: 'blur(2px)', transform: `translateY(${grows ? 40 : -40}%)` }, {}], {
    duration: 320,
    easing: EASE_OUT,
  });
}

const moving = new WeakMap<HTMLElement, Animation>();

/** Runs `change`; the items that stay move to their new place, and new ones fade in. */
export function rearrange(items: HTMLElement[], change: () => void) {
  if (still.matches) {
    change();
    return;
  }
  // Measured while they may still be moving, so fast typing never makes them jump.
  const before = items.map((item) => item.getBoundingClientRect());
  for (const item of items) moving.get(item)?.cancel();
  change();
  const after = items.map((item) => item.getBoundingClientRect());
  let fresh = 0;
  items.forEach((item, i) => {
    const from = before[i];
    const to = after[i];
    if (to.width === 0 || to.bottom < 0 || to.top > innerHeight) return;
    const x = from.left - to.left;
    const y = from.top - to.top;
    const stays = from.width > 0 && Math.abs(y) < innerHeight;
    if (stays && Math.abs(x) < 1 && Math.abs(y) < 1) return;
    moving.set(
      item,
      stays
        ? item.animate([{ transform: `translate(${x}px, ${y}px)` }, {}], { duration: 320, easing: EASE_OUT })
        : item.animate([{ opacity: 0, transform: 'translateY(6px)' }, {}], {
            duration: 220,
            delay: Math.min(fresh++, 5) * 30,
            easing: EASE_OUT,
            fill: 'backwards',
          }),
    );
  });
}

const CHOSEN = '[aria-current], [aria-pressed="true"], [aria-selected="true"]';

/**
 * One highlight that glides to the chosen item instead of jumping. With data-glide="hover" it also follows the pointer.
 * The look is .glide in src/styles/global.css.
 */
export function glide(box: HTMLElement) {
  const light = document.createElement('span');
  light.className = 'glide';
  light.setAttribute('aria-hidden', 'true');
  let pointed: HTMLElement | null = null;

  const place = () => {
    const chosen = box.querySelector<HTMLElement>(CHOSEN);
    const target = pointed?.isConnected ? pointed : chosen;
    if (!light.isConnected) box.prepend(light);
    if (!target || target.offsetWidth === 0) {
      delete light.dataset.on;
      return;
    }
    // It appears in place; it glides only from one item to the next.
    const appears = light.dataset.on === undefined;
    if (appears) light.style.transition = 'none';
    light.style.width = `${target.offsetWidth}px`;
    light.style.height = `${target.offsetHeight}px`;
    light.style.translate = `${target.offsetLeft}px ${target.offsetTop}px`;
    if (appears) {
      void light.offsetWidth;
      light.style.transition = '';
    }
    light.dataset.on = target === chosen ? 'chosen' : 'pointed';
  };

  if (box.dataset.glide === 'hover' && matchMedia('(hover: hover)').matches) {
    box.addEventListener('pointerover', (event) => {
      const item = (event.target as Element).closest<HTMLElement>('a, button');
      if (!item || item === pointed) return;
      pointed = item;
      place();
    });
    box.addEventListener('pointerleave', () => {
      pointed = null;
      place();
    });
  }
  // The scripts of the page only set the aria attributes; the highlight follows by itself.
  new MutationObserver((changes) => {
    if (changes.every(({ target, addedNodes }) => target === box && addedNodes.length === 1 && addedNodes[0] === light)) return;
    pointed = null;
    place();
  }).observe(box, {
    subtree: true,
    childList: true,
    attributes: true,
    attributeFilter: ['aria-current', 'aria-pressed', 'aria-selected'],
  });
  new ResizeObserver(place).observe(box);
  place();
  box.dataset.gliding = '';
}
