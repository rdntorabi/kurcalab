/**
 * Kitperch content model.
 *
 * - Categories:  src/content/categories.yaml
 * - Agents:      src/content/agents/<slug>.md  (one file = one agent)
 * - Resources:   src/content/resources/<slug>.yaml  (one file = one skill or tool card)
 * - Sets:        src/content/sets/<slug>.yaml  (one job, with its agents, skills and tools in order)
 * - Digests:     src/content/digests/<YYYY-MM-DD>.yaml  (the week in AI; the file name is the day it came out)
 *
 * The frontmatter fields of an agent file must match the schema below; the body
 * is the whole template (the instructions) that the visitor copies.
 * Files that start with "_" are not published (e.g. _new-agent-template.md).
 */
import { defineCollection, reference } from 'astro:content';
import { file, glob } from 'astro/loaders';
import { z } from 'astro/zod';
import { characterIds } from './lib/characters';

const categories = defineCollection({
  loader: file('src/content/categories.yaml'),
  schema: z.object({
    name: z.string(),
    description: z.string().optional(),
    /** Icon shown in the menu (src/components/Icon.astro). */
    icon: z.string().default('grid'),
    order: z.number().default(100),
  }),
});

const agents = defineCollection({
  loader: glob({ pattern: '**/[^_]*.md', base: './src/content/agents' }),
  schema: z.object({
    /** Shown in the address: /agents/<slug>/ (lower-case letters, digits and hyphens). */
    slug: z.string().regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/, 'A slug may only contain lower-case letters, digits and hyphens.'),
    /** A short English name for the job: Scriptwriter, Video Editor, Editor… */
    name: z.string().min(2),
    /** An id from categories.yaml. */
    category: reference('categories'),
    /** One line with a concrete result. This tells a first-time visitor what it is for. */
    outcome: z.string().min(10),
    /** A short paragraph on what the agent does. */
    summary: z.string(),
    /** The steps the agent works in (optional). */
    steps: z.array(z.string()).default([]),
    /** What the visitor needs to bring. */
    inputs: z
      .array(
        z.object({
          label: z.string(),
          description: z.string(),
          required: z.boolean().default(true),
        }),
      )
      .min(1),
    /** A realistic example: the input, the chat in between (if any) and the result. */
    example: z.object({
      title: z.string(),
      input: z.string(),
      exchange: z
        .array(
          z.object({
            agent: z.string(),
            user: z.string(),
          }),
        )
        .default([]),
      output: z.string(),
      /** A short quote for the preview on the home page (optional). */
      highlight: z.string().optional(),
    }),
    /** Source: a Kitperch original or the GitHub repository it was adapted from. */
    source: z.discriminatedUnion('type', [
      z.object({
        type: z.literal('kurcalab'),
        note: z.string().optional(),
      }),
      z.object({
        type: z.literal('github'),
        repo: z.string(),
        url: z.url(),
        author: z.string().optional(),
        note: z.string().optional(),
      }),
    ]),
    /** License (optional; shown only if filled in). */
    license: z
      .object({
        name: z.string(),
        url: z.url().optional(),
      })
      .optional(),
    /** Tools needed besides the chat (optional). */
    tools: z
      .array(
        z.object({
          name: z.string(),
          purpose: z.string().optional(),
          url: z.url().optional(),
          required: z.boolean().default(true),
        }),
      )
      .default([]),
    /** Platform tests that were really done (optional; shown only if there is a record). */
    platformTests: z
      .array(
        z.object({
          platform: z.string(),
          model: z.string().optional(),
          date: z.coerce.date(),
          result: z.enum(['works', 'partial', 'fails']),
          notes: z.string().optional(),
        }),
      )
      .default([]),
    /** Icon for the agent’s job (src/components/Icon.astro). */
    icon: z.string().default('bot'),
    /**
     * The agent’s character (src/lib/characters.ts). Every agent has its own;
     * two agents can’t share one (the tests check this). Add a new character for a new agent.
     */
    character: z.enum(characterIds, {
      error: `Choose a character for this agent: ${characterIds.join(', ')}`,
    }),
    /** Extra job words and keywords for the search. */
    keywords: z.array(z.string()).default([]),
    /** Feature it on the home page? If there are several, the first in the order is used. */
    featured: z.boolean().default(false),
    /** Place in the library (smaller comes first). */
    order: z.number().default(100),
    /** Language of the template. */
    lang: z.string().default('en'),
    /** Drafts are visible only on the development server and are never published. */
    draft: z.boolean().default(false),
  }),
});

const resources = defineCollection({
  loader: glob({ pattern: '**/[^_]*.yaml', base: './src/content/resources' }),
  schema: z.object({
    name: z.string().min(2),
    /** skill: you add it to an AI assistant. tool: it runs on its own. */
    type: z.enum(['skill', 'tool']),
    category: reference('categories'),
    icon: z.string().default('wrench'),
    /** One line: what the visitor gets out of it. */
    outcome: z.string().min(10),
    /** In our own words; never copied from the project's page. */
    summary: z.string(),
    goodFor: z.array(z.string()).min(1),
    firstStep: z.object({
      text: z.string(),
      /** Exactly as in the official instructions. */
      command: z.string().optional(),
      url: z.url().optional(),
    }),
    /** The official page or repository. */
    link: z.url(),
    maker: z.string(),
    license: z.string(),
    cost: z.enum(['free', 'mixed', 'paid']),
    costNote: z.string(),
    /** "any": it runs without an assistant, so it fits every one of them. */
    worksWith: z.array(z.enum(['claude', 'chatgpt', 'gemini', 'any'])).min(1),
    worksWithNote: z.string(),
    /** easy: in the browser or a chat. medium: one install step. technical: Python, API keys or a server. */
    level: z.enum(['easy', 'medium', 'technical']),
    goodToKnow: z.array(z.string()).default([]),
    keywords: z.array(z.string()).default([]),
    /** The day someone last compared this card with the official page. */
    checked: z.coerce.date(),
    order: z.number().default(100),
    draft: z.boolean().default(false),
  }),
});

const sets = defineCollection({
  loader: glob({ pattern: '**/[^_]*.yaml', base: './src/content/sets' }),
  schema: z.object({
    /** The job, as the visitor would say it: "Make a Reel". */
    name: z.string().min(2),
    category: reference('categories'),
    outcome: z.string().min(10),
    summary: z.string(),
    /** What Google shows: the job in the words people type, and a short, true description. */
    search: z.object({ title: z.string().min(15).max(55), description: z.string().min(70).max(160) }),
    need: z.array(z.string()).min(1),
    result: z.string(),
    /** Real questions about the job, answered on the page. Say what the set can't do, too. */
    questions: z.array(z.object({ q: z.string().endsWith('?'), a: z.string().min(40) })).min(2),
    steps: z
      .array(
        z.object({
          title: z.string(),
          text: z.string(),
          /** File names without the ending. A wrong or hidden one stops the build (src/lib/library.ts). */
          use: z
            .array(
              z.union([
                z.strictObject({ agent: z.string(), optional: z.boolean().default(false) }),
                z.strictObject({ resource: z.string(), optional: z.boolean().default(false) }),
              ]),
            )
            .min(1),
        }),
      )
      .min(2),
    keywords: z.array(z.string()).default([]),
    order: z.number().default(100),
    draft: z.boolean().default(false),
  }),
});

const libraryItem = z.union([
  z.strictObject({ agent: z.string() }),
  z.strictObject({ resource: z.string() }),
  z.strictObject({ set: z.string() }),
]);

const digests = defineCollection({
  loader: glob({ pattern: '[0-9]*.yaml', base: './src/content/digests' }),
  schema: z.object({
    /** The most useful news of the week, as a headline. */
    title: z.string().min(10).max(70),
    intro: z.string().min(20),
    news: z
      .array(
        z.object({
          title: z.string().min(10),
          /** In our own words; never copied from the article. */
          what: z.string(),
          /** What it means for someone who uses AI for everyday work. */
          why: z.string(),
          source: z.string(),
          url: z.url(),
          /** The day the source published it. */
          date: z.coerce.date(),
        }),
      )
      .min(3)
      .max(5),
    /** File names of three skill or tool cards. A wrong or hidden one stops the build (src/lib/library.ts). */
    tools: z.array(z.string()).length(3),
    tryThis: z.object({ title: z.string(), text: z.string(), use: libraryItem }),
    draft: z.boolean().default(false),
  }),
});

export const collections = { categories, agents, resources, sets, digests };
