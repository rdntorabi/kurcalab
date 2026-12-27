# Kitperch

A library for using AI, sorted by what people want to do. It holds agent templates to copy, cards for AI skills and tools, and sets that put them in order for one job.

It is a static [Astro](https://astro.build) site. No server, database or account is needed.

## Running it

You need Node.js 22 or newer.

```bash
npm install      # the first time
npm run dev      # http://localhost:4321
```

| Command | What it does |
| --- | --- |
| `npm run dev` | Development server. Draft agents are visible too. |
| `npm run build` | Builds the finished site into the `dist/` folder. |
| `npm run preview` | Shows the built site on your computer. |
| `npm run check` | Checks types and the content schema. |
| `npm run verify` | Check + build + tests (run it before publishing). |

The site is hosted on Cloudflare: every change on `main` goes live by itself. `netlify.toml` only forwards the old address, kurcalab.netlify.app.

## Adding an agent

1. Copy `src/content/agents/_new-agent-template.md` and save it with the agent's name, for example `src/content/agents/video-editor.md`.
2. Fill in the fields at the top. Each one has a note beside it.
3. Write the whole template under the `---` line. The "Copy template" button copies exactly this text.
4. Delete the line `draft: true` or change it to `false`.
5. Check it with `npm run verify`. If a field is missing or wrong, it tells you which file and which field.

## Adding a skill or tool

One file = one card: `src/content/resources/<name>.yaml`. Copy an existing one and change every field.

- Read the official page the same day and write that day in `checked`. If something isn't clear there, leave it out; never guess.
- Write it in our own words. The `command` must be exactly the official one.
- `type`: `skill` is added to an AI assistant, `tool` runs on its own (then `worksWith: [any]`).
- `level`: `easy` = browser or chat, `medium` = one install step, `technical` = Python, API keys or a server.
- `cost`: `free`, `mixed` (free and paid) or `paid`; explain it in `costNote`.

## Adding a set

One file = one job: `src/content/sets/<name>.yaml`. Each step lists `agent:` or `resource:` names (file names without the ending). A name that isn't in the library stops the build.

## Adding a weekly digest

One file = one issue: `src/content/digests/<YYYY-MM-DD>.yaml`, named after the day it comes out. The daily team writes it on Saturday.

- 3 to 5 news items, each with the link and date of its original source, in our own words.
- `tools`: three cards from `src/content/resources`. `tryThis.use`: one agent, card or set. A name that isn't in the library stops the build.
- “Digest” appears in the menu as soon as there is one issue.

## More

If you need a new category, add an item to `src/content/categories.yaml`.

Optional fields (`license`, `tools`, `platformTests`, `steps`, `example.exchange`, `example.highlight`) appear on the page only when they are filled in. If the source is GitHub, write `source.type: github` and the repository details; add only tests you really did under `platformTests`.

## What is where?

| File | Content |
| --- | --- |
| `src/content/agents/*.md` | Agents: one file = one agent |
| `src/content/resources/*.yaml` | Skills and tools: one file = one card |
| `src/content/digests/*.yaml` | Weekly digests: one file = one issue |
| `src/content/sets/*.yaml` | Sets: one file = one job |
| `src/content/categories.yaml` | Categories |
| `src/content.config.ts` | Schema of all content fields |
| `src/lib/library.ts` | Puts agents, skills and tools in one list and checks the sets |
| `src/components/Library.astro` | The list with search and filters |
| `docs/design-system.md` | Design rules: layout, button priority, use of colour and characters |
| `src/styles/tokens.css` | All colour, font, spacing and motion settings |
| `src/components/Logo.astro` | Logo |
| `src/lib/characters.ts` | Agent characters |
| `src/components/AgentScene.astro` | Agent cover (the character on its lit stage) |
| `src/components/Character.astro` | Woodpecker: the face of the brand, four poses (not used for agents) |
| `src/components/home/` | Home page sections: ask box, explainer cards (`inside/`), pick-copy-paste, our rules, FAQ |
| `src/lib/finder.ts`, `src/pages/search.json.ts` | Search as you type: the ask box and the search window (`/` or Ctrl K) |
| `src/config/site.ts` | The agent in the pick-copy-paste cards (`demoAgent`) and the visitor counter (`goatcounterCode`) |
| `src/i18n/en.ts` | Interface texts |
| `src/pages/index.astro` | Home page: ask box, explainer cards, sets, steps, rules, then the whole library |
| `src/pages/sets/`, `src/pages/tools/` | Set pages; skill and tool pages |
| `src/pages/og/` | Preview images for shared links |
| `src/pages/sitemap.xml.ts`, `robots.txt.ts` | For search engines |
| `src/pages/agents/[slug].astro` | Agent page |
| `public/_redirects` | Sends the old Turkish addresses (`/ajanlar/…`) to the new pages |
| `tests/site.test.mjs` | Tests that check the built site |

## Design

All the rules: [docs/design-system.md](docs/design-system.md).

- **Palette:** `#38265B` dark purple · `#7349D3` purple · `#DEF03E` lime · `#FAF8FF` lavender white. All colours are in `src/styles/tokens.css`.
- **Themes:** Dark is the default; the sun/moon button in the menu switches to light and the choice is saved in the browser. The dark colours are in the `:root[data-theme='dark']` part of `src/styles/tokens.css`.
- **Logo:** `public/brand/kitperch-logo.svg` for the light theme and `public/brand/kitperch-logo-dark.svg` for the dark theme. The logomark is `public/brand/kitperch-mark.svg` (wide, in the footer) and `kitperch-mark-tall.svg`. `public/favicon.svg` and `public/apple-touch-icon.png` show only “Kit”, because the full logomark can't be read that small. The lime in the logo is `#CFDF46`. The logos of the old name, Kurcalab, are in `brand/`.
- **Font:** Headings and body use Figtree (`@fontsource-variable/figtree`), served with the site. The steps for going back to Adelphi are in `src/config/site.ts`.
- **Brand character:** The woodpecker in the purple hoodie is the face of the brand; it isn't used for agents. The originals are `brand/kurcalab-mascot-poses.webp` and `brand/kurcalab-mascot-walk.webp`; the poses the site uses are in `src/assets/mascot/`.
- **Agent characters:** Every agent has its own character, chosen with `character: <id>` in the agent file. It appears on the card, in badges, in the sets and in the sample chat. To add one, put the picture at `src/assets/characters/<id>.png` and add a line to `src/lib/characters.ts` (originals: `brand/karakterler/`). The tests warn you if two agents share a character or an agent has none.
- **Agent covers:** `src/components/AgentScene.astro` shows the character on its lit stage (`src/assets/scenes/<id>.webp`). Without that file it stands on a single-colour background that follows the theme (`--color-art`).
- **Home page cards:** they read the content files, so new agents, sets and tools appear by themselves. "An agent is a text you copy" shows the `example.highlight` field of the agent you point at.
- **Our rules on the home page:** the texts are in `src/i18n/en.ts` under `home.rules`. Change them there when the rules change.
- **Category icons:** the `icon` field in `src/content/categories.yaml`; the names come from the list in `src/components/Icon.astro`.
