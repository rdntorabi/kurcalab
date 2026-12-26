/**
 * Ajan karakterleri. Görseller: src/assets/characters/<kimlik>.png
 * (asıl dosyalar brand/karakterler/ altında).
 *
 * Her ajan, kendi dosyasında `character: <kimlik>` ile bir karakter seçer; iki ajan aynı
 * karakteri kullanamaz. Yeni ajan için yeni karakter: görseli src/assets/characters/ altına
 * koy ve buraya bir satır ekle.
 */
export const characters = {
  kalem: {
    label: 'Kalemli mor bulut',
  },
  megafon: {
    label: 'Megafonlu limon yıldız',
  },
  kulaklik: {
    label: 'Kulaklıklı pembe kalp',
  },
  buyutec: {
    label: 'Büyüteçli lila elmas',
  },
  saat: {
    label: 'Saatli mor çark',
  },
  'tuy-kalem': {
    label: 'Tüy kalemli pelerinli fasulye',
  },
  bere: {
    label: 'Bereli pembe bulut',
  },
  vr: {
    label: 'Gözlüklü mavi piksel',
  },
  gozluk: {
    label: 'Gözlüklü limon üçgen',
  },
  'capsule-ivory-scarf': {
    label: 'Atkılı krem kapsül',
  },
  'capsule-lime-watch': {
    label: 'Saatli limon kapsül',
  },
  'capsule-orchid-headset': {
    label: 'Kulaklıklı pembe kapsül',
  },
  'capsule-periwinkle-glasses': {
    label: 'Gözlüklü mavi kapsül',
  },
  'capsule-violet-quill': {
    label: 'Tüy kalemli mor kapsül',
  },
  'cloud-ivory-headset': {
    label: 'Kulaklıklı krem bulut',
  },
  'cloud-lime-quill': {
    label: 'Tüy kalemli limon bulut',
  },
  'cloud-orchid-glasses': {
    label: 'Gözlüklü pembe bulut',
  },
  'cloud-periwinkle-watch': {
    label: 'Saatli mavi bulut',
  },
  'cloud-violet-beret': {
    label: 'Bereli mor bulut',
  },
  'cog-ivory-pencil': {
    label: 'Kalemli krem çark',
  },
  'cog-lime-glasses': {
    label: 'Gözlüklü limon çark',
  },
  'cog-orchid-scarf': {
    label: 'Atkılı pembe çark',
  },
  'cog-periwinkle-headset': {
    label: 'Kulaklıklı mavi çark',
  },
  'cog-violet-watch': {
    label: 'Saatli koyu mor çark',
  },
  'facet-ivory-watch': {
    label: 'Saatli krem elmas',
  },
  'facet-lime-visor': {
    label: 'Vizörlü limon elmas',
  },
  'facet-orchid-quill': {
    label: 'Tüy kalemli pembe elmas',
  },
  'facet-periwinkle-beret': {
    label: 'Bereli mavi elmas',
  },
  'facet-violet-loupe': {
    label: 'Büyüteçli mor elmas',
  },
  'folio-ivory-visor': {
    label: 'Vizörlü krem kitap',
  },
  'folio-lime-pencil': {
    label: 'Kalemli limon kitap',
  },
  'folio-orchid-loupe': {
    label: 'Büyüteçli pembe kitap',
  },
  'folio-periwinkle-megaphone': {
    label: 'Megafonlu mavi kitap',
  },
  'folio-violet-scarf': {
    label: 'Atkılı mor kitap',
  },
  'heart-ivory-loupe': {
    label: 'Büyüteçli krem kalp',
  },
  'heart-lime-scarf': {
    label: 'Atkılı limon kalp',
  },
  'heart-orchid-megaphone': {
    label: 'Megafonlu pembe kalp',
  },
  'heart-periwinkle-pencil': {
    label: 'Kalemli mavi kalp',
  },
  'heart-violet-headset': {
    label: 'Kulaklıklı mor kalp',
  },
  'peak-ivory-megaphone': {
    label: 'Megafonlu krem üçgen',
  },
  'peak-lime-headset': {
    label: 'Kulaklıklı limon üçgen',
  },
  'peak-orchid-pencil': {
    label: 'Kalemli pembe üçgen',
  },
  'peak-periwinkle-scarf': {
    label: 'Atkılı mavi üçgen',
  },
  'peak-violet-glasses': {
    label: 'Gözlüklü mor üçgen',
  },
  'petal-ivory-beret': {
    label: 'Bereli krem çiçek',
  },
  'petal-lime-megaphone': {
    label: 'Megafonlu limon çiçek',
  },
  'petal-orchid-visor': {
    label: 'Vizörlü pembe çiçek',
  },
  'petal-periwinkle-loupe': {
    label: 'Büyüteçli mavi çiçek',
  },
  'petal-violet-pencil': {
    label: 'Kalemli mor çiçek',
  },
  'pixel-ivory-glasses': {
    label: 'Gözlüklü krem piksel',
  },
  'pixel-lime-beret': {
    label: 'Bereli limon piksel',
  },
  'pixel-orchid-watch': {
    label: 'Saatli pembe piksel',
  },
  'pixel-periwinkle-quill': {
    label: 'Tüy kalemli mavi piksel',
  },
  'pixel-violet-visor': {
    label: 'Vizörlü mor piksel',
  },
  'ray-ivory-quill': {
    label: 'Tüy kalemli krem yıldız',
  },
  'ray-lime-loupe': {
    label: 'Büyüteçli limon yıldız',
  },
  'ray-orchid-beret': {
    label: 'Bereli pembe yıldız',
  },
  'ray-periwinkle-visor': {
    label: 'Vizörlü mavi yıldız',
  },
  'ray-violet-megaphone': {
    label: 'Megafonlu mor yıldız',
  },
} as const;

export type CharacterId = keyof typeof characters;
export const characterIds = Object.keys(characters) as [CharacterId, ...CharacterId[]];
