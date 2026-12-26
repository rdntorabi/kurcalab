/**
 * Agent characters. For each one:
 *   src/assets/characters/<id>.png   cut-out, transparent (small places, link previews, Instagram slides)
 *   src/assets/scenes/<id>.webp      on the lit stage (cards and the agent page); optional
 * Originals: brand/characters-2026-*.webp; the older ones are in brand/karakterler/.
 * The ids describe the older pictures. They stay as they are, because agent files and the slides use them.
 *
 * Each agent picks one with `character: <id>` in its own file; two agents can't use
 * the same one. New character: put its picture in src/assets/characters/ and add a
 * line here.
 */
export const characters = {
  kalem: {
    label: 'Purple cloud with a headset',
  },
  megafon: {
    label: 'Yellow sunburst',
  },
  kulaklik: {
    label: 'Pink heart',
  },
  buyutec: {
    label: 'Lilac diamond with a monocle',
  },
  saat: {
    label: 'Purple gear',
  },
  'tuy-kalem': {
    label: 'Cream page with a folded corner',
  },
  bere: {
    label: 'Pink cloud with a beret',
  },
  vr: {
    label: 'Blue pixel with headphones',
  },
  gozluk: {
    label: 'Lime triangle with glasses',
  },
  'capsule-ivory-scarf': {
    label: 'Cream capsule with a lime bookmark',
  },
  'capsule-lime-watch': {
    label: 'Lime capsule with a watch',
  },
  'capsule-orchid-headset': {
    label: 'Pink capsule with headphones',
  },
  'capsule-periwinkle-glasses': {
    label: 'Blue capsule with glasses',
  },
  'capsule-violet-quill': {
    label: 'Violet ink drop',
  },
  'cloud-ivory-headset': {
    label: 'Cream cloud with headphones',
  },
  'cloud-lime-quill': {
    label: 'Lime cloud with a quill',
  },
  'cloud-orchid-glasses': {
    label: 'Pink cloud with glasses',
  },
  'cloud-periwinkle-watch': {
    label: 'Blue cloud with a watch',
  },
  'cloud-violet-beret': {
    label: 'Lilac four-pointed star',
  },
  'cog-ivory-pencil': {
    label: 'Cream calendar page',
  },
  'cog-lime-glasses': {
    label: 'Lime gear with glasses',
  },
  'cog-orchid-scarf': {
    label: 'Pink gear with a scarf',
  },
  'cog-periwinkle-headset': {
    label: 'Blue gear with headphones',
  },
  'cog-violet-watch': {
    label: 'Dark purple gear with a watch',
  },
  'facet-ivory-watch': {
    label: 'Cream diamond with a watch',
  },
  'facet-lime-visor': {
    label: 'Lime diamond with a visor',
  },
  'facet-orchid-quill': {
    label: 'Pink diamond with a quill',
  },
  'facet-periwinkle-beret': {
    label: 'Blue diamond with a beanie',
  },
  'facet-violet-loupe': {
    label: 'Purple circle with sunglasses',
  },
  'folio-ivory-visor': {
    label: 'Cream book with a visor',
  },
  'folio-lime-pencil': {
    label: 'Lime open book',
  },
  'folio-orchid-loupe': {
    label: 'Pink book with a magnifying glass',
  },
  'folio-periwinkle-megaphone': {
    label: 'Blue book with a megaphone',
  },
  'folio-violet-scarf': {
    label: 'Purple book with a scarf',
  },
  'heart-ivory-loupe': {
    label: 'Cream heart with a magnifying glass',
  },
  'heart-lime-scarf': {
    label: 'Lime star',
  },
  'heart-orchid-megaphone': {
    label: 'Pink double arrow shape',
  },
  'heart-periwinkle-pencil': {
    label: 'Blue heart with a pencil',
  },
  'heart-violet-headset': {
    label: 'Purple heart with headphones',
  },
  'peak-ivory-megaphone': {
    label: 'Cream triangle with a megaphone',
  },
  'peak-lime-headset': {
    label: 'Lime triangle with headphones',
  },
  'peak-orchid-pencil': {
    label: 'Pink triangle with a pencil',
  },
  'peak-periwinkle-scarf': {
    label: 'Blue triangle with a scarf',
  },
  'peak-violet-glasses': {
    label: 'Purple triangle with glasses',
  },
  'petal-ivory-beret': {
    label: 'Cream flower with a beanie',
  },
  'petal-lime-megaphone': {
    label: 'Lime flower with a megaphone',
  },
  'petal-orchid-visor': {
    label: 'Pink flower with a visor',
  },
  'petal-periwinkle-loupe': {
    label: 'Blue flower with a magnifying glass',
  },
  'petal-violet-pencil': {
    label: 'Purple flower with a newsboy cap',
  },
  'pixel-ivory-glasses': {
    label: 'Cream pixel with glasses',
  },
  'pixel-lime-beret': {
    label: 'Lime pixel with a beanie',
  },
  'pixel-orchid-watch': {
    label: 'Pink pixel with a watch',
  },
  'pixel-periwinkle-quill': {
    label: 'Blue pixel with a quill',
  },
  'pixel-violet-visor': {
    label: 'Purple pixel with a visor',
  },
  'ray-ivory-quill': {
    label: 'Cream star with a quill',
  },
  'ray-lime-loupe': {
    label: 'Lime star with a magnifying glass',
  },
  'ray-orchid-beret': {
    label: 'Pink star with a beanie',
  },
  'ray-periwinkle-visor': {
    label: 'Blue star with a visor',
  },
  'ray-violet-megaphone': {
    label: 'Purple star with a megaphone',
  },
} as const;

export type CharacterId = keyof typeof characters;
export const characterIds = Object.keys(characters) as [CharacterId, ...CharacterId[]];
