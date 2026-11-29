/**
 * Kategori karakterleri. Görseller: src/assets/characters/<kimlik>.png
 * (asıl dosyalar brand/karakterler/ altında).
 *
 * Her kategori categories.yaml içinde bir karakter seçer; ajanlar kendi kategorisinin
 * karakteriyle görünür. Bir ajan dosyasına `character: <kimlik>` yazılırsa o ajan için
 * kategori karakteri yerine bu kullanılır.
 *
 * `backdrop`: küçük resim (ajan kartı) zemini; karakterin rengiyle çakışmayacak şekilde seçildi.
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
    backdrop: { from: '#f7fbd8', to: '#e2ef8c', dark: false },
  },
  'tuy-kalem': {
    label: 'Tüy kalemli pelerinli fasulye',
    backdrop: { from: '#8460dc', to: '#5e36be', dark: true },
  },
  bere: {
    label: 'Bereli pembe bulut',
    backdrop: { from: '#f7fbd8', to: '#e2ef8c', dark: false },
  },
  vr: {
    label: 'Gözlüklü mavi piksel',
    backdrop: { from: '#f6f1ff', to: '#dccefb', dark: false },
  },
  gozluk: {
    label: 'Gözlüklü limon üçgen',
    backdrop: { from: '#8460dc', to: '#5e36be', dark: true },
  },
} as const;

export type CharacterId = keyof typeof characters;
export const characterIds = Object.keys(characters) as [CharacterId, ...CharacterId[]];
