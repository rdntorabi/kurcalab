/** Data for the ask box and the search window (src/lib/finder.ts): one short line per page. */
import type { APIRoute, ImageMetadata } from 'astro';
import { getImage } from 'astro:assets';
import { getItems, getSets, setHref } from '../lib/library';
import { normalizeForSearch } from '../lib/search';
import type { FinderEntry } from '../lib/finder';

const characters = import.meta.glob<{ default: ImageMetadata }>('../assets/characters/*.png', { eager: true });

export const GET: APIRoute = async () => {
  const [items, sets] = await Promise.all([getItems(), getSets()]);
  const entries: FinderEntry[] = [
    ...sets.map(({ data, id }, i) => ({
      type: 'set' as const,
      name: data.name,
      outcome: data.outcome,
      href: setHref(sets[i]),
      text: normalizeForSearch([data.name, id, data.outcome, data.summary, ...data.keywords].join(' ')),
    })),
    ...(await Promise.all(
      items.map(async (item) => {
        const picture = item.agent && characters[`../assets/characters/${item.agent.data.character}.png`]?.default;
        return {
          type: item.type,
          name: item.name,
          outcome: item.outcome,
          href: item.href,
          text: item.search,
          image: picture ? (await getImage({ src: picture, width: 80 })).src : undefined,
        };
      }),
    )),
  ];
  return new Response(JSON.stringify(entries), { headers: { 'Content-Type': 'application/json; charset=utf-8' } });
};
