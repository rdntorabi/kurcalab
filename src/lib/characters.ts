/**
 * Agent characters. Pictures: src/assets/characters/<id>.png
 * (the originals are in brand/karakterler/).
 *
 * Each agent picks one with `character: <id>` in its own file; two agents can't use
 * the same one. New character: put its picture in src/assets/characters/ and add a
 * line here.
 */
export const characters = {
  kalem: {
    label: 'Purple cloud with a pencil',
  },
  megafon: {
    label: 'Lime star with a megaphone',
  },
  kulaklik: {
    label: 'Pink heart with headphones',
  },
  buyutec: {
    label: 'Lilac diamond with a magnifying glass',
  },
  saat: {
    label: 'Purple gear with a watch',
  },
  'tuy-kalem': {
    label: 'Caped bean with a quill',
  },
  bere: {
    label: 'Pink cloud with a beanie',
  },
  vr: {
    label: 'Blue pixel with glasses',
  },
  gozluk: {
    label: 'Lime triangle with glasses',
  },
  'capsule-ivory-scarf': {
    label: 'Cream capsule with a scarf',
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
    label: 'Purple capsule with a quill',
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
    label: 'Purple cloud with a beanie',
  },
  'cog-ivory-pencil': {
    label: 'Cream gear with a pencil',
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
    label: 'Purple diamond with a magnifying glass',
  },
  'folio-ivory-visor': {
    label: 'Cream book with a visor',
  },
  'folio-lime-pencil': {
    label: 'Lime book with a pencil',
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
    label: 'Lime heart with a scarf',
  },
  'heart-orchid-megaphone': {
    label: 'Pink heart with a megaphone',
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
    label: 'Purple flower with a pencil',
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
