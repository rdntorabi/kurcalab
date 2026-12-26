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

/** Categories that have at least one agent, together with their agents. */
export async function getLibrary() {
  const [agents, categories] = await Promise.all([getPublishedAgents(), getCategories()]);
  const groups = categories
    .map((category) => ({
      category,
      agents: agents.filter((agent) => agent.data.category.id === category.id),
    }))
    .filter((group) => group.agents.length > 0);
  const featured = agents.find((agent) => agent.data.featured) ?? agents[0];
  return { agents, groups, featured };
}

export function getCategoryName(agent: Agent, categories: Category[]): string {
  return categories.find((c) => c.id === agent.data.category.id)?.data.name ?? agent.data.category.id;
}

export function agentSearchText(agent: Agent, categoryName: string): string {
  const { name, outcome, summary, keywords } = agent.data;
  return normalizeForSearch([name, categoryName, outcome, summary, ...keywords].join(' '));
}

export const agentHref = (agent: Agent) => `/agents/${agent.id}/`;

