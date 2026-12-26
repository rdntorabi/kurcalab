import { getCollection, type CollectionEntry } from 'astro:content';
import { site } from '../config/site';
import { normalizeForSearch } from './search';

export type Agent = CollectionEntry<'agents'>;
export type Category = CollectionEntry<'categories'>;

const byOrder = <T extends { data: { order: number; name: string } }>(a: T, b: T) =>
  a.data.order - b.data.order || a.data.name.localeCompare(b.data.name, site.lang);

/** Published agents. Drafts are listed only on the development server. */
export async function getPublishedAgents(): Promise<Agent[]> {
  const agents = await getCollection(
    'agents',
    ({ data }) => data.lang === site.lang && (import.meta.env.DEV || !data.draft),
  );
  return agents.sort(byOrder);
}

export async function getCategories(): Promise<Category[]> {
  const categories = await getCollection('categories');
  return categories.sort(byOrder);
}

export function getCategoryName(agent: Agent, categories: Category[]): string {
  return categories.find((c) => c.id === agent.data.category.id)?.data.name ?? agent.data.category.id;
}

export function agentSearchText(agent: Agent, categoryName: string): string {
  const { name, outcome, summary, keywords } = agent.data;
  return normalizeForSearch([name, categoryName, outcome, summary, ...keywords].join(' '));
}

export const agentHref = (agent: Agent) => `/agents/${agent.id}/`;

