/**
 * Arama için metni sadeleştirir: küçük harf + Türkçe karakterler (ı→i, ş→s …).
 * Hem derleme sırasında hem tarayıcıda kullanılır; astro:content'e bağımlı değildir.
 */
const FOLD: Record<string, string> = { ç: 'c', ğ: 'g', ı: 'i', ö: 'o', ş: 's', ü: 'u', â: 'a', î: 'i', û: 'u' };

export function normalizeForSearch(value: string): string {
  return value
    .toLocaleLowerCase('tr')
    .normalize('NFC')
    .replace(/[çğıöşüâîû]/g, (ch) => FOLD[ch] ?? ch)
    .replace(/\s+/g, ' ')
    .trim();
}
