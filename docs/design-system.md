# Kurcalab design system

Goal: a calm resource that is quick to scan and that anyone interested in AI can use with confidence. The palette and the characters belong to the brand; everything else steps back for the content.

## What we took from the references

| Pattern in the reference | Why it works | Its place in Kurcalab |
| --- | --- | --- |
| Fixed menu with labels on the left; the active item has a frame | A visible menu is easier to find; people always know where they are | Sidebar: pages + categories. The categories are also filters |
| Thin toolbar at the top | Tools that stay in the same place on every page are learned | Search (`/` key) on the left, theme button on the right |
| Banner with text on the left and a large character on the right; action at the bottom left | The eye goes from the headline to the button in one line | `.banner`: home page, agent page and 404 |
| Narrow action panel beside the banner (filled button on top, outlined one below) | The decision is in one place and doesn't compete with the content | New agent on the home page; "Copy template" on the agent page, visible while scrolling |
| Horizontal cards with a small picture | More options can be scanned at a glance | Agent library |
| Tall boxes with an info bar and a square button at the bottom | A few highlighted paths | "From idea to published" steps |
| Line-by-line list | Easy to compare | "Agents at work" |

**What we left out on purpose:** countdowns, online counters, reward and balance displays, carousels that turn on their own, icon-only menus. The first group rushes people and lowers trust; an icon-only menu hides the meaning.

## Rules

1. **One lime button per screen.** Lime (`.btn--primary`) is only the main action of the page: explore or copy. The second most important action is purple (`.btn--secondary`), the others are outlined (`.btn`).
2. **Purple = place and interaction.** Active menu item, chosen filter, link, hover.
3. **Surfaces are flat.** A 1-pixel line separates panels, not a shadow. Gradients only in `.banner` and behind characters.
4. **Corners are small.** 4 / 6 / 10 px. No pill-shaped buttons or tags.
5. **One font.** Figtree; hierarchy comes from size and the weights 500/600. No labels in all capitals.
6. **Characters stand alone.** On a calm, single-colour background, without stars, spheres or decoration. The woodpecker stands only for the brand: home page banner and 404.
7. **Motion is a response.** No animation plays on its own.
8. **Touch targets are at least 44 px;** the focus ring is always visible; text contrast is at least 4.5:1 in both themes.

## Layout

```
≥ 64rem                                      < 64rem
┌────────┬───────────────────────────────┐   ┌──────────────────────┐
│ logo   │ search                  theme │   │ logo  search   theme │
│ pages  ├──────────────────────┬────────┤   ├──────────────────────┤
│        │ banner               │ action │   │ banner               │
│ cate-  ├──────────────────────┴────────┤   │ action panel         │
│ gories │ content                       │   │ content              │
└────────┴───────────────────────────────┘   ├──────────────────────┤
                                             │ bottom menu (5 items)│
                                             └──────────────────────┘
```

The library has buttons for the type and lists for category, assistant, level and cost. On phones the lists stand two by two.

Cards: `ItemCard.astro` for agents (character), skills and tools (icon); `SetCard.astro` for sets. Skills and tools never get a character.

## Files

- Variables: `src/styles/tokens.css`
- Shared parts (`.btn`, `.panel`, `.banner`, `.section`, `.tag`): `src/styles/global.css`
- Shell (sidebar, toolbar, bottom menu): `src/layouts/BaseLayout.astro`
