/**
 * Kurcalab content model.
 *
 * - Categories:  src/content/categories.yaml
 * - Agents:      src/content/agents/<slug>.md  (one file = one agent)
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
    /** Source: a Kurcalab original or the GitHub repository it was adapted from. */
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

export const collections = { categories, agents };
