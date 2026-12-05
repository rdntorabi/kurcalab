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
  'capsule-ivory-scarf': {
    label: 'Atkılı krem kapsül',
    backdrop: { from: '#8460dc', to: '#5e36be', dark: true },
  },
  'capsule-lime-watch': {
    label: 'Saatli limon kapsül',
    backdrop: { from: '#8460dc', to: '#5e36be', dark: true },
  },
  'capsule-orchid-headset': {
    label: 'Kulaklıklı pembe kapsül',
    backdrop: { from: '#f6f1ff', to: '#dccefb', dark: false },
  },
  'capsule-periwinkle-glasses': {
    label: 'Gözlüklü mavi kapsül',
    backdrop: { from: '#f7fbd8', to: '#e2ef8c', dark: false },
  },
  'capsule-violet-quill': {
    label: 'Tüy kalemli mor kapsül',
    backdrop: { from: '#f6f1ff', to: '#dccefb', dark: false },
  },
  'cloud-ivory-headset': {
    label: 'Kulaklıklı krem bulut',
    backdrop: { from: '#8460dc', to: '#5e36be', dark: true },
  },
  'cloud-lime-quill': {
    label: 'Tüy kalemli limon bulut',
    backdrop: { from: '#8460dc', to: '#5e36be', dark: true },
  },
  'cloud-orchid-glasses': {
    label: 'Gözlüklü pembe bulut',
    backdrop: { from: '#f6f1ff', to: '#dccefb', dark: false },
  },
  'cloud-periwinkle-watch': {
    label: 'Saatli mavi bulut',
    backdrop: { from: '#f7fbd8', to: '#e2ef8c', dark: false },
  },
  'cloud-violet-beret': {
    label: 'Bereli mor bulut',
    backdrop: { from: '#f6f1ff', to: '#dccefb', dark: false },
  },
  'cog-ivory-pencil': {
    label: 'Kalemli krem çark',
    backdrop: { from: '#8460dc', to: '#5e36be', dark: true },
  },
  'cog-lime-glasses': {
    label: 'Gözlüklü limon çark',
    backdrop: { from: '#8460dc', to: '#5e36be', dark: true },
  },
  'cog-orchid-scarf': {
    label: 'Atkılı pembe çark',
    backdrop: { from: '#f6f1ff', to: '#dccefb', dark: false },
  },
  'cog-periwinkle-headset': {
    label: 'Kulaklıklı mavi çark',
    backdrop: { from: '#f7fbd8', to: '#e2ef8c', dark: false },
  },
  'cog-violet-watch': {
    label: 'Saatli koyu mor çark',
    backdrop: { from: '#f6f1ff', to: '#dccefb', dark: false },
  },
  'facet-ivory-watch': {
    label: 'Saatli krem elmas',
    backdrop: { from: '#8460dc', to: '#5e36be', dark: true },
  },
  'facet-lime-visor': {
    label: 'Vizörlü limon elmas',
    backdrop: { from: '#8460dc', to: '#5e36be', dark: true },
  },
  'facet-orchid-quill': {
    label: 'Tüy kalemli pembe elmas',
    backdrop: { from: '#f6f1ff', to: '#dccefb', dark: false },
  },
  'facet-periwinkle-beret': {
    label: 'Bereli mavi elmas',
    backdrop: { from: '#f7fbd8', to: '#e2ef8c', dark: false },
  },
  'facet-violet-loupe': {
    label: 'Büyüteçli mor elmas',
    backdrop: { from: '#f6f1ff', to: '#dccefb', dark: false },
  },
  'folio-ivory-visor': {
    label: 'Vizörlü krem kitap',
    backdrop: { from: '#8460dc', to: '#5e36be', dark: true },
  },
  'folio-lime-pencil': {
    label: 'Kalemli limon kitap',
    backdrop: { from: '#8460dc', to: '#5e36be', dark: true },
  },
  'folio-orchid-loupe': {
    label: 'Büyüteçli pembe kitap',
    backdrop: { from: '#f6f1ff', to: '#dccefb', dark: false },
  },
  'folio-periwinkle-megaphone': {
    label: 'Megafonlu mavi kitap',
    backdrop: { from: '#f7fbd8', to: '#e2ef8c', dark: false },
  },
  'folio-violet-scarf': {
    label: 'Atkılı mor kitap',
    backdrop: { from: '#f6f1ff', to: '#dccefb', dark: false },
  },
  'heart-ivory-loupe': {
    label: 'Büyüteçli krem kalp',
    backdrop: { from: '#8460dc', to: '#5e36be', dark: true },
  },
  'heart-lime-scarf': {
    label: 'Atkılı limon kalp',
    backdrop: { from: '#8460dc', to: '#5e36be', dark: true },
  },
  'heart-orchid-megaphone': {
    label: 'Megafonlu pembe kalp',
    backdrop: { from: '#f6f1ff', to: '#dccefb', dark: false },
  },
  'heart-periwinkle-pencil': {
    label: 'Kalemli mavi kalp',
    backdrop: { from: '#f7fbd8', to: '#e2ef8c', dark: false },
  },
  'heart-violet-headset': {
    label: 'Kulaklıklı mor kalp',
    backdrop: { from: '#f6f1ff', to: '#dccefb', dark: false },
  },
  'peak-ivory-megaphone': {
    label: 'Megafonlu krem üçgen',
    backdrop: { from: '#8460dc', to: '#5e36be', dark: true },
  },
  'peak-lime-headset': {
    label: 'Kulaklıklı limon üçgen',
    backdrop: { from: '#8460dc', to: '#5e36be', dark: true },
  },
  'peak-orchid-pencil': {
    label: 'Kalemli pembe üçgen',
    backdrop: { from: '#f6f1ff', to: '#dccefb', dark: false },
  },
  'peak-periwinkle-scarf': {
    label: 'Atkılı mavi üçgen',
    backdrop: { from: '#f7fbd8', to: '#e2ef8c', dark: false },
  },
  'peak-violet-glasses': {
    label: 'Gözlüklü mor üçgen',
    backdrop: { from: '#f6f1ff', to: '#dccefb', dark: false },
  },
  'petal-ivory-beret': {
    label: 'Bereli krem çiçek',
    backdrop: { from: '#8460dc', to: '#5e36be', dark: true },
  },
  'petal-lime-megaphone': {
    label: 'Megafonlu limon çiçek',
    backdrop: { from: '#8460dc', to: '#5e36be', dark: true },
  },
  'petal-orchid-visor': {
    label: 'Vizörlü pembe çiçek',
    backdrop: { from: '#f6f1ff', to: '#dccefb', dark: false },
  },
  'petal-periwinkle-loupe': {
    label: 'Büyüteçli mavi çiçek',
    backdrop: { from: '#f7fbd8', to: '#e2ef8c', dark: false },
  },
  'petal-violet-pencil': {
    label: 'Kalemli mor çiçek',
    backdrop: { from: '#f6f1ff', to: '#dccefb', dark: false },
  },
  'pixel-ivory-glasses': {
    label: 'Gözlüklü krem piksel',
    backdrop: { from: '#8460dc', to: '#5e36be', dark: true },
  },
  'pixel-lime-beret': {
    label: 'Bereli limon piksel',
    backdrop: { from: '#8460dc', to: '#5e36be', dark: true },
  },
  'pixel-orchid-watch': {
    label: 'Saatli pembe piksel',
    backdrop: { from: '#f6f1ff', to: '#dccefb', dark: false },
  },
  'pixel-periwinkle-quill': {
    label: 'Tüy kalemli mavi piksel',
    backdrop: { from: '#f7fbd8', to: '#e2ef8c', dark: false },
  },
  'pixel-violet-visor': {
    label: 'Vizörlü mor piksel',
    backdrop: { from: '#f6f1ff', to: '#dccefb', dark: false },
  },
  'ray-ivory-quill': {
    label: 'Tüy kalemli krem yıldız',
    backdrop: { from: '#8460dc', to: '#5e36be', dark: true },
  },
  'ray-lime-loupe': {
    label: 'Büyüteçli limon yıldız',
    backdrop: { from: '#8460dc', to: '#5e36be', dark: true },
  },
  'ray-orchid-beret': {
    label: 'Bereli pembe yıldız',
    backdrop: { from: '#f6f1ff', to: '#dccefb', dark: false },
  },
  'ray-periwinkle-visor': {
    label: 'Vizörlü mavi yıldız',
    backdrop: { from: '#f7fbd8', to: '#e2ef8c', dark: false },
  },
  'ray-violet-megaphone': {
    label: 'Megafonlu mor yıldız',
    backdrop: { from: '#f6f1ff', to: '#dccefb', dark: false },
  },
} as const;

export type CharacterId = keyof typeof characters;
export const characterIds = Object.keys(characters) as [CharacterId, ...CharacterId[]];
