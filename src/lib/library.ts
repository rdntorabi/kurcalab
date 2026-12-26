/**
 * The whole library: agents, skills and tools as one list, and the sets that put them in order.
 */
import { getCollection, type CollectionEntry } from 'astro:content';
import { agentHref, agentSearchText, getCategories, getCategoryName, getPublishedAgents, type Agent } from './agents';
import { normalizeForSearch } from './search';

export type Resource = CollectionEntry<'resources'>;
export type JobSet = CollectionEntry<'sets'>;
export type Digest = CollectionEntry<'digests'>;
export type ItemType = 'agent' | 'skill' | 'tool';

export interface LibraryItem {
  type: ItemType;
  id: string;
  href: string;
  name: string;
  outcome: string;
  category: string;
  categoryName: string;
  worksWith: string[];
  level: 'easy' | 'medium' | 'technical';
  cost: 'free' | 'mixed' | 'paid';
  draft: boolean;
  /** Simplified text for the search script. */
  search: string;
  /** Set for agents: they show their character. */
  agent?: Agent;
  /** Set for skills and tools: they show an icon. */
  icon?: string;
}

const visible = ({ data }: { data: { draft: boolean } }) => import.meta.env.DEV || !data.draft;
const byOrder = (a: Resource | JobSet, b: Resource | JobSet) =>
  a.data.order - b.data.order || a.data.name.localeCompare(b.data.name);

export async function getResources(): Promise<Resource[]> {
  return (await getCollection('resources', visible)).sort(byOrder);
}

export async function getSets(): Promise<JobSet[]> {
  return (await getCollection('sets', visible)).sort(byOrder);
}

/** The weekly digests, newest first. */
export async function getDigests(): Promise<Digest[]> {
  return (await getCollection('digests', visible)).sort((a, b) => b.id.localeCompare(a.id));
}

export const digestHref = (digest: Digest) => `/digest/${digest.id}/`;
export const longDate = (day: Date | string) =>
  new Intl.DateTimeFormat('en-US', { dateStyle: 'long', timeZone: 'UTC' }).format(new Date(day));

export const resourceHref = (resource: Resource) => `/tools/${resource.id}/`;
export const setHref = (set: JobSet) => `/sets/${set.id}/`;

/** Agents first, then skills and tools; each in its own order. */
export async function getItems(): Promise<LibraryItem[]> {
  const [agents, resources, categories] = await Promise.all([getPublishedAgents(), getResources(), getCategories()]);
  return [
    ...agents.map((agent): LibraryItem => {
      const categoryName = getCategoryName(agent, categories);
      return {
        type: 'agent',
        id: agent.id,
        href: agentHref(agent),
        name: agent.data.name,
        outcome: agent.data.outcome,
        category: agent.data.category.id,
        categoryName,
        // Templates are written for these two chats, are free, and only need copy and paste.
        worksWith: ['claude', 'chatgpt'],
        level: 'easy',
        cost: 'free',
        draft: agent.data.draft,
        search: agentSearchText(agent, categoryName),
        agent,
      };
    }),
    ...resources.map((resource): LibraryItem => {
      const { data } = resource;
      const category = categories.find((c) => c.id === data.category.id);
      if (!category) throw new Error(`Tool card "${resource.id}": there is no category "${data.category.id}".`);
      const words = [data.name, category.data.name, data.outcome, data.summary, data.maker, ...data.goodFor, ...data.keywords];
      return {
        type: data.type,
        id: resource.id,
        href: resourceHref(resource),
        name: data.name,
        outcome: data.outcome,
        category: category.id,
        categoryName: category.data.name,
        worksWith: data.worksWith,
        level: data.level,
        cost: data.cost,
        draft: data.draft,
        search: normalizeForSearch(words.join(' ')),
        icon: data.icon,
      };
    }),
  ];
}

/** Categories that have at least one item, with the number of items. */
export async function getUsedCategories() {
  const [items, categories] = await Promise.all([getItems(), getCategories()]);
  return categories
    .map((category) => ({ category, count: items.filter((item) => item.category === category.id).length }))
    .filter(({ count }) => count > 0);
}

export interface SetStep {
  title: string;
  text: string;
  items: { item: LibraryItem; optional: boolean }[];
}

/** The steps of a set with their items. A name that isn't in the library stops the build. */
export function resolveSteps(set: JobSet, items: LibraryItem[]): SetStep[] {
  return set.data.steps.map((step) => ({
    title: step.title,
    text: step.text,
    items: step.use.map((use) => {
      const id = 'agent' in use ? use.agent : use.resource;
      const item = items.find((i) => i.id === id && ('agent' in use ? i.type === 'agent' : i.type !== 'agent'));
      if (!item) throw new Error(`Set "${set.id}", step "${step.title}": "${id}" is not in the library.`);
      return { item, optional: use.optional };
    }),
  }));
}

/** The agents of a set, once each, in the order of the steps. */
export function setAgents(steps: SetStep[]): Agent[] {
  return [...new Set(steps.flatMap((step) => step.items.flatMap(({ item }) => (item.agent ? [item.agent] : []))))];
}

/** The three tool cards of a digest and the page behind "Try this". A name that isn't in the library stops the build. */
export function resolveDigest(digest: Digest, items: LibraryItem[], sets: JobSet[]) {
  const missing = (name: string) => new Error(`Digest "${digest.id}": "${name}" is not in the library.`);
  const tools = digest.data.tools.map((id) => {
    const item = items.find((i) => i.id === id && i.type !== 'agent');
    if (!item) throw missing(id);
    return item;
  });
  const { use } = digest.data.tryThis;
  if ('set' in use) {
    const set = sets.find((s) => s.id === use.set);
    if (!set) throw missing(use.set);
    return { tools, target: { name: set.data.name, href: setHref(set) } };
  }
  const id = 'agent' in use ? use.agent : use.resource;
  const item = items.find((i) => i.id === id && ('agent' in use ? i.type === 'agent' : i.type !== 'agent'));
  if (!item) throw missing(id);
  return { tools, target: { name: item.name, href: item.href } };
}
