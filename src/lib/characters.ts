/**
 * Ajan karakterleri. Görseller: src/assets/characters/<kimlik>.png
 * (asıl dosyalar brand/karakterler/ altında).
 *
 * Her ajan, kendi dosyasında `character: <kimlik>` ile bir karakter seçer; iki ajan aynı
 * karakteri kullanamaz. Yeni ajan için yeni karakter: görseli src/assets/characters/ altına
 * koy ve buraya bir satır ekle.
 *
 * `backdrop`: ajan kartındaki küçük resmin zemini; karakterin rengiyle çakışmayacak şekilde seçildi.
 */
export const characters = {
  kalem: {
    label: 'Kalemli mor bulut',
    backdrop: { from: '#f6f1ff', to: '#dccefb', dark: false },
  },
  megafon: {
    label: 'Megafonlu limon yıldız',
    backdrop: { from: '#8460dc', to: '#5e36be', dark: true },
  },
  kulaklik: {
    label: 'Kulaklıklı pembe kalp',
    backdrop: { from: '#f6f1ff', to: '#e2d6fb', dark: false },
  },
  buyutec: {
    label: 'Büyüteçli lila elmas',
    backdrop: { from: '#45306f', to: '#22173a', dark: true },
  },
  saat: {
    label: 'Saatli mor çark',
    backdrop: { from: '#45306f', to: '#22173a', dark: true },
  },
  'tuy-kalem': {
    label: 'Tüy kalemli pelerinli fasulye',
    backdrop: { from: '#8460dc', to: '#5e36be', dark: true },
  },
  bere: {
    label: 'Bereli pembe bulut',
    backdrop: { from: '#f6f1ff', to: '#dccefb', dark: false },
  },
  vr: {
    label: 'Gözlüklü mavi piksel',
    backdrop: { from: '#f7fbd8', to: '#e2ef8c', dark: false },
  },
  gozluk: {
    label: 'Gözlüklü limon üçgen',
    backdrop: { from: '#8460dc', to: '#5e36be', dark: true },
  },
} as const;

export type CharacterId = keyof typeof characters;
export const characterIds = Object.keys(characters) as [CharacterId, ...CharacterId[]];
