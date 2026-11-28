/**
 * Arayüz metinleri (Türkçe).
 * Yeni bir dil eklemek için bu dosyayı kopyala (ör. en.ts), metinleri çevir
 * ve src/i18n/index.ts içindeki sözlüğe ekle.
 */
export const tr = {
  meta: {
    homeTitle: 'Kurcalab · Yapay zekâ ajan şablonları',
    homeDescription:
      'Hazır yapay zekâ ajanlarını kopyala, kendi Claude ya da ChatGPT sohbetinde çalıştır. Hesap, kurulum ya da API anahtarı gerekmez.',
    agentTitle: (name: string) => `${name} · Kurcalab`,
    notFoundTitle: 'Sayfa bulunamadı · Kurcalab',
  },
  a11y: {
    skipToContent: 'İçeriğe geç',
    mainNav: 'Ana menü',
    breadcrumb: 'Konum',
    home: 'Kurcalab ana sayfa',
  },
  nav: {
    library: 'Kütüphane',
    howItWorks: 'Nasıl çalışır?',
    faq: 'Sık sorulanlar',
    categories: 'Kategoriler',
  },
  theme: {
    dark: 'Koyu tema',
  },
  sidebar: {
    noteTitle: 'Hesap yok',
    noteBody: 'Kopyala, sohbetine yapıştır.',
  },
  home: {
    title: 'Hazır yapay zekâ ajanlarını kopyala, kendi sohbetinde çalıştır.',
    facts: [
      { icon: 'user-x', label: 'Hesap yok' },
      { icon: 'key', label: 'API anahtarı yok' },
      { icon: 'message', label: 'Claude veya ChatGPT’ye yapıştır' },
    ],
    explore: 'Ajanları keşfet',
    characterAlt: 'Kurcalab’ın ağaçkakan maskotu',
    seeExample: 'Örneği gör',
    libraryTitle: 'Ajanlar',
    agentCount: (n: number) => `${n} ajan`,
    filterAll: 'Tümü',
    filterLabel: 'Kategoriye göre süz',
    searchLabel: 'Ne yapmak istiyorsun?',
    searchPlaceholder: 'ör. Reels metni',
    searchResults: (n: number) => (n === 0 ? 'Eşleşen ajan yok.' : `${n} ajan bulundu.`),
    emptyTitle: 'Bu iş için henüz bir ajan yok.',
    emptyBody: 'Başka bir kelime dene ya da tüm ajanlara bak.',
    clearSearch: 'Aramayı temizle',
    spotlightBadge: 'Yeni ajan',
    workflowTitle: 'Fikirden yayına dört ajan',
    showcaseTitle: 'Ajanlar iş başında',
    showcaseLink: 'Örneğin tamamı',
    showcaseBefore: 'Önce',
    showcaseAfter: 'Sonra',
    howTitle: 'Üç adımda',
    howSteps: ['Ajanını seç', 'Şablonu kopyala', 'Sohbete yapıştır'],
    howChatTitle: 'Yeni sohbet',
    howChatReply: (name: string) => `Merhaba, ben ${name}. Başlamak için birkaç şey soracağım.`,
    faqTitle: 'Sık sorulanlar',
    faq: [
      {
        q: 'Kurcalab nedir?',
        a: 'Türkçe yapay zekâ ajan şablonlarının kütüphanesi. Her şablon, bir işi adım adım yapan hazır bir talimat metnidir.',
      },
      {
        q: 'Nasıl kullanırım?',
        a: 'Ajanın sayfasında “Şablonu kopyala”ya bas, Claude veya ChatGPT’de yeni bir sohbet aç ve yapıştır. Ajan sana neye ihtiyacı olduğunu sorar.',
      },
      {
        q: 'Hesap ya da API anahtarı gerekir mi?',
        a: 'Hayır. Kurcalab’da hesap açmazsın; şablonu kendi yapay zekâ sohbetinde kullanırsın.',
      },
      {
        q: 'Hangi yapay zekâlarla kullanabilirim?',
        a: 'Şablonlar Claude ve ChatGPT düşünülerek yazılır. Benzer sohbet asistanlarında da deneyebilirsin.',
      },
      {
        q: 'Yazdıklarım Kurcalab’a gider mi?',
        a: 'Hayır. Sohbet, kullandığın yapay zekâ hizmetinde geçer; Kurcalab sohbetini görmez.',
      },
      {
        q: 'Şablonu değiştirebilir miyim?',
        a: 'Evet. Yapıştırmadan önce metni dilediğin gibi düzenleyebilirsin; örneğin markana özel bir kural ekleyebilirsin.',
      },
    ],
    finalTitle: 'Sıradaki içeriğin bir şablon uzakta.',
  },
  card: {
    inspect: 'Şablonu incele',
  },
  agent: {
    sourceOriginal: 'Kurcalab orijinali',
    sourceGithub: 'GitHub’dan uyarlandı',
    draft: 'Taslak',
    copy: 'Şablonu kopyala',
    copyShort: 'Kopyala',
    copied: 'Kopyalandı',
    copySuccess: 'Şablon panoya kopyalandı.',
    copyFallback:
      'Otomatik kopyalanamadı. Şablonun metni seçildi; Ctrl+C ile ya da telefonda “Kopyala” ile kopyalayabilirsin.',
    nextStepLabel: 'Sonraki adım',
    nextStep: 'Claude veya ChatGPT’de yeni bir sohbet aç ve şablonu yapıştır.',
    bringTitle: 'Yanında getir',
    required: 'Gerekli',
    optional: 'İsteğe bağlı',
    whatTitle: (name: string) => `${name} ne yapar?`,
    exampleTitle: 'Örnek',
    exampleLead: 'Şablonu yapıştırdıktan sonra sohbet aşağı yukarı böyle ilerler.',
    exampleYou: 'Sen',
    exampleStepInput: 'Bilgilerini verirsin',
    exampleStepAgent: 'Seçenek sunar',
    exampleStepChoice: 'Seçimini yaparsın',
    exampleStepOutput: 'Sonucu teslim eder',
    promptTitle: 'Şablonun tamamı',
    promptLead: 'Kopyala düğmesi bu metnin tamamını, olduğu gibi kopyalar.',
    detailsTitle: 'Şablon bilgileri',
    detailsSource: 'Kaynak',
    detailsLicense: 'Lisans',
    detailsTools: 'Gerekli araçlar',
    detailsToolOptional: 'isteğe bağlı',
    detailsTests: 'Platform testleri',
    detailsLanguage: 'Dil',
    testResult: {
      works: 'Çalışıyor',
      partial: 'Kısmen çalışıyor',
      fails: 'Çalışmıyor',
    },
    backToLibrary: 'Kütüphaneye dön',
    moreTitle: 'Diğer ajanlar',
  },
  languages: {
    tr: 'Türkçe',
    en: 'İngilizce',
  } as Record<string, string>,
  footer: {
    mascot: 'Maskotumuz ağaçkakan: her şeyi kurcalar.',
    disclaimer:
      'Kurcalab, Anthropic ya da OpenAI ile bağlantılı değildir. Claude ve ChatGPT, sahiplerinin ticari markalarıdır.',
  },
  notFound: {
    title: 'Bu sayfayı bulamadık.',
    body: 'Aradığın ajan taşınmış ya da henüz yayımlanmamış olabilir.',
  },
};

export type Strings = typeof tr;
