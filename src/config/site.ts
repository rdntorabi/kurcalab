/** Siteyle ilgili sabit bilgiler. Dil eklemek istediğinde buradan başla. */
export const site = {
  name: 'Kurcalab',
  lang: 'tr',
  locale: 'tr_TR',
  themeColor: '#faf8ff',
  themeColorDark: '#110b1f',
  /**
   * İsteğe bağlı Adobe Fonts web projesi kimliği. Boşken hiçbir Adobe dosyası yüklenmez.
   * Adelphi PE Variable'a geri dönmek istersen: fonts.adobe.com → Web Projeleri → "Kurcalab"
   * projesinde karakter setini "Tüm karakterler" yap (varsayılan set ğ, ı, İ, ş harflerini içermiyor),
   * kimliği ('opu7yrm') buraya yaz ve tokens.css'teki --font-sans'ı 'adelphi-pe-variable' yap.
   */
  adobeFontsKitId: '' as string,
  /** Ana sayfada afişin yanındaki panelde tanıtılan ajan (slug). */
  spotlightAgent: 'takvimci' as string,
  /** "Fikirden yayına" bölümündeki sıra: ajan ve o adımın fiili. */
  workflow: [
    { slug: 'takvimci', verb: 'Planla' },
    { slug: 'senarist', verb: 'Yaz' },
    { slug: 'kurgucu', verb: 'Kurgula' },
    { slug: 'editor', verb: 'Toparla' },
  ],
} as const;
