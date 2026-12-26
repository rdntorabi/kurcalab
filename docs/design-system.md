# Kurcalab design system

Goal: a calm, modern place where anyone interested in AI finds the right agent, skill or tool. It should feel like a precise instrument, not a toy. The palette and the characters belong to the brand; everything else steps back for the content.

## The idea

The home page asks one question, "What do you want to do?", and the visitor can answer it on the spot. Everything on the page is a working sample of the library, not a picture of one: the cards read the same files as the real pages, so a new agent or tool shows up in them by itself.

The one bold element is the ask box with the woodpecker on its edge. It pecks while you type. Nothing else on the page competes with it.

## What we took from the references

| Pattern in the reference | Its place in Kurcalab |
| --- | --- |
| Dark canvas with diagonal beams of light | The background of every page, in the brand purple instead of blue |
| Binary code behind the headline | The words of our own agent templates; they light up near the pointer |
| Floating glass menu | The same bar on every page; on phones a dock at the bottom |
| Large, light, centred headline with a silver fade | Home and list pages. Agent, tool and set pages stay left-aligned, because people read there |
| Bento of glass cards with small working displays | "What is inside": sets, agents, tools, "What fits you", "No sign-up" |
| Three cards in a fan, the middle one in front | "How it works": pick, copy, paste. This really is a sequence, so the cards are numbered |
| Open list on the left, live panel on the right | "What gets in": the rules of the library, each with a real example |

**What we left out on purpose:** invented numbers and charts, customer logos, countdowns, sliders that move on their own.

## Rules

1. **One lime button per screen.** Lime (`.btn--primary`) is only the main action: find, copy, start. The others are glass (`.btn`) or purple (`.btn--secondary`).
2. **Purple = place and interaction.** Active menu item, chosen filter, link, hover, the light behind the page.
3. **Depth comes from light, not shadow.** Panels are glass with a 1-pixel edge. The edge lights up near the pointer. A glow at the bottom means "this one is active".
4. **Corners follow size.** 8 px small parts, 12 px buttons and fields, 20 px panels and the menu.
5. **One font.** Figtree. Large headlines are light (350), card titles medium (550). No labels in all capitals. The monospace font is only for text you copy: templates and commands.
6. **The woodpecker stands for the brand:** on the ask box, one home page card, empty searches, the footer and the 404 page. Every agent keeps its own character. Skills and tools get an icon.
7. **Motion is an answer.** Things move when you type, point, click or choose. Nothing starts on its own, and everything stands still with "reduce motion". One eye-catching movement per part at most; see "Motion".
8. **Touch targets are at least 44 px;** the focus ring is always visible; text contrast is at least 4.5:1 in both themes.
9. **Only true facts.** Numbers are counted from the content files. The public text never says a template or a tool was "tested".

## Motion

The timings and patterns follow what we learned from affectui.com, chosen for a library: people come to find something, so nothing makes them wait.

| Movement | Where | Time |
| --- | --- | --- |
| **Dip**: a pressed button gets a little smaller | all buttons and chips | 120 ms |
| **Glide**: one highlight moves to the chosen item (`data-glide`) | menu, search results, single choices | 200 ms |
| **Rearrange**: cards move to their new place, new ones fade in | library filters and search | 320 ms |
| **Roll**: a number rolls up or down to its new value | number of results, "What fits you" | 320 ms |
| **Pop**: something small settles with a spring | the tick after copying | 360 ms |
| **Unfold**: an answer opens to its height (`.unfold`) | FAQ and rules | 320 ms |

The scripts are in `src/lib/motion.ts`, the timings in `src/styles/tokens.css`. No libraries.

**What we left out on purpose:** moving backgrounds, text that appears while scrolling, and numbers that count up from zero.

## Themes

Dark is the default. The sun/moon button switches to light, and the choice is saved in the browser. Both use the same variables.

## Layout

```
≥ 64rem                                       < 64rem
   ┌───────────────────────────────────┐      ┌──────────────────────┐
   │ logo   sets agents tools …  ⌕  ☼  │      │ logo          ⌕   ☼  │
   └───────────────────────────────────┘      ├──────────────────────┤
              What do you want                │ question + ask box   │
                 to do?                       │ cards, one per row   │
         ┌───────ask box────────┐             │ …                    │
   ┌──────────┐┌──────────────────────┐       │ ┌──────────────────┐ │
   │ bento    ││                      │       │ │ dock: 5 items    │ │
   └──────────┘└──────────────────────┘       └─┴──────────────────┴─┘
```

Search opens everywhere with the search button, `/` or `Ctrl K`. The library keeps its own filters: type, category, assistant, level and cost.

## Files

- Variables: `src/styles/tokens.css`
- Shared parts (`.btn`, `.panel`, `.banner`, `.section`, `.tag`): `src/styles/global.css`
- Shell (menu, dock, search window): `src/layouts/BaseLayout.astro`, `src/components/SearchDialog.astro`
- Search logic for the ask box and the search window: `src/lib/finder.ts`; its data: `src/pages/search.json.ts`
- Home page cards: `src/components/home/`
