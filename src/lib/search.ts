/**
 * Simplifies text for search: lowercase, no accents (é→e, ç→c), single spaces.
 * Used both at build time and in the browser; does not depend on astro:content.
 */
export function normalizeForSearch(value: string): string {
  return value
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .replace(/\s+/g, ' ')
    .trim();
}
