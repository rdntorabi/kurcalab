/**
 * Search as you type, for the ask box on the home page and the search window on every page.
 * The visitor may write a whole sentence ("I want to make a video for Instagram"):
 * small words are ignored and the best matches come first.
 */
import { glide } from './motion';
import { normalizeForSearch } from './search';
import { t } from '../i18n';

export interface FinderEntry {
  type: 'set' | 'agent' | 'skill' | 'tool';
  name: string;
  outcome: string;
  href: string;
  /** Simplified text with everything that can be found. */
  text: string;
  /** Small character picture (agents only). */
  image?: string;
}

const SMALL_WORDS = new Set(
  'a an and are at be can could do does for from get give go have help how i id im in is it like make me my need of on or our please should some something that the this to us want was we what when which with would you your'.split(
    ' ',
  ),
);
const MAX_RESULTS = 6;

/** The words that matter. "I want to" alone gives nothing, so the list waits for a real word. */
export function queryTerms(query: string): string[] {
  return normalizeForSearch(query)
    .replace(/[’']/g, '')
    .split(/[^\p{L}\p{N}]+/u)
    .filter((word) => word && !SMALL_WORDS.has(word));
}

/** "videos" also finds "video", "replying" also finds "reply". */
const stem = (word: string) => (word.length > 4 ? word.replace(/(ing|ies|es|s)$/, '') : word);

export function findEntries(entries: FinderEntry[], query: string, max = MAX_RESULTS): FinderEntry[] {
  const terms = queryTerms(query).map(stem);
  if (terms.length === 0) return [];
  const scored = entries.map((entry, order) => {
    const name = ` ${normalizeForSearch(entry.name)}`;
    const outcome = ` ${normalizeForSearch(entry.outcome)}`;
    const text = ` ${entry.text}`;
    let score = 0;
    let hits = 0;
    for (const term of terms) {
      // Only the start of a word counts, so "ai" doesn't find "maintain".
      const inWord = ` ${term}`;
      const points = name.includes(inWord) ? 6 : outcome.includes(inWord) ? 3 : text.includes(inWord) ? 2 : 0;
      if (points > 0) hits++;
      score += points;
    }
    if (hits === terms.length) score += 4;
    if (score > 0 && entry.type === 'set') score += 1;
    return { entry, order, score };
  });
  const best = Math.max(...scored.map(({ score }) => score));
  return scored
    .filter(({ score }) => score > 0 && score >= best / 3)
    .sort((a, b) => b.score - a.score || a.order - b.order)
    .slice(0, max)
    .map(({ entry }) => entry);
}

let loading: Promise<FinderEntry[]> | undefined;
function loadEntries(): Promise<FinderEntry[]> {
  loading ??= fetch('/search.json')
    .then((response) => {
      if (!response.ok) throw new Error(String(response.status));
      return response.json() as Promise<FinderEntry[]>;
    })
    .catch((error) => {
      loading = undefined; // try again with the next letter
      throw error;
    });
  return loading;
}

/**
 * Connects a form [data-finder] that holds an input, a list and a status line.
 * Arrow keys choose a result; Enter opens the chosen one, or the first.
 */
export function setupFinder(form: HTMLFormElement) {
  const input = form.querySelector<HTMLInputElement>('[data-finder-input]')!;
  const list = form.querySelector<HTMLElement>('[data-finder-list]')!;
  const box = form.querySelector<HTMLElement>('[data-finder-box]')!;
  const status = form.querySelector<HTMLElement>('[data-finder-status]')!;
  const row = form.querySelector<HTMLTemplateElement>('template')!;
  let active = -1;
  let run = 0;
  glide(list);

  const options = () => Array.from(list.querySelectorAll<HTMLAnchorElement>('a'));
  const setOpen = (open: boolean) => {
    box.hidden = !open;
    input.setAttribute('aria-expanded', String(open && options().length > 0));
  };
  const choose = (index: number) => {
    const all = options();
    active = all.length === 0 ? -1 : (index + all.length) % all.length;
    all.forEach((option, i) => option.setAttribute('aria-selected', String(i === active)));
    if (active >= 0) {
      input.setAttribute('aria-activedescendant', all[active].id);
      all[active].scrollIntoView({ block: 'nearest' });
    } else input.removeAttribute('aria-activedescendant');
  };

  const render = (entries: FinderEntry[]) => {
    list.replaceChildren(
      ...entries.map((entry, i) => {
        const option = row.content.firstElementChild!.cloneNode(true) as HTMLAnchorElement;
        option.id = `${list.id}-${i}`;
        option.href = entry.href;
        option.querySelector('[data-name]')!.textContent = entry.name;
        option.querySelector('[data-outcome]')!.textContent = entry.outcome;
        option.querySelector('[data-type]')!.textContent = t.finder.types[entry.type];
        const face = option.querySelector<HTMLElement>('[data-face]')!;
        if (entry.image) {
          const image = new Image(40, 40);
          image.src = entry.image;
          image.alt = '';
          face.replaceChildren(image);
        } else {
          face.querySelectorAll<HTMLElement>('[data-icon]').forEach((icon) => {
            if (icon.dataset.icon !== entry.type) icon.remove();
          });
        }
        return option;
      }),
    );
  };

  /** Shows the results for the current text; returns them. */
  const update = async (): Promise<FinderEntry[]> => {
    const mine = ++run;
    active = -1;
    input.removeAttribute('aria-activedescendant');
    if (queryTerms(input.value).length === 0) {
      list.replaceChildren();
      status.textContent = '';
      setOpen(false);
      return [];
    }
    try {
      const found = findEntries(await loadEntries(), input.value);
      if (mine !== run) return found; // the visitor has typed on
      render(found);
      status.textContent = found.length > 0 ? t.finder.count(found.length) : t.finder.none;
      setOpen(true);
      return found;
    } catch {
      if (mine === run) {
        list.replaceChildren();
        status.textContent = t.finder.failed;
        setOpen(true);
      }
      return [];
    }
  };

  input.addEventListener('focus', () => {
    loadEntries().catch(() => {});
    if (input.value) void update();
  });
  input.addEventListener('input', () => void update());
  input.addEventListener('keydown', (event) => {
    if (event.key === 'ArrowDown' || event.key === 'ArrowUp') {
      if (options().length === 0) return;
      event.preventDefault();
      choose(event.key === 'ArrowDown' ? active + 1 : active < 0 ? -1 : active - 1);
    } else if (event.key === 'Escape' && !box.hidden && !form.closest('dialog')) {
      setOpen(false);
    }
  });
  form.addEventListener('submit', async (event) => {
    event.preventDefault();
    const chosen = options()[active]?.href;
    if (chosen) {
      location.href = chosen;
      return;
    }
    const [first] = await update();
    if (first) location.href = first.href;
    else input.focus();
  });
  // The results close when the visitor goes somewhere else on the page.
  document.addEventListener('pointerdown', (event) => {
    if (!form.closest('dialog') && !form.contains(event.target as Node)) setOpen(false);
  });
  form.addEventListener('focusout', (event) => {
    if (!form.closest('dialog') && event.relatedTarget && !form.contains(event.relatedTarget as Node)) setOpen(false);
  });

  return { update, input };
}
