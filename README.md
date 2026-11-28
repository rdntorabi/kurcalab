# Kurcalab

Türkçe yapay zekâ ajan şablonları kütüphanesi. Ziyaretçi yapmak istediği işe uygun ajanı bulur, örneğini görür, şablonu kopyalar ve kendi Claude ya da ChatGPT sohbetine yapıştırır.

Statik bir [Astro](https://astro.build) sitesidir. Sunucu, veritabanı ya da hesap gerekmez.

## Çalıştırma

Node.js 22 veya üstü gerekir.

```bash
npm install      # ilk seferde
npm run dev      # http://localhost:4321
```

| Komut | Ne yapar |
| --- | --- |
| `npm run dev` | Geliştirme sunucusu. Taslak ajanlar da görünür. |
| `npm run build` | Yayına hazır siteyi `dist/` klasörüne üretir. |
| `npm run preview` | Üretilen siteyi yerelde gösterir. |
| `npm run check` | Tür ve içerik şeması denetimi. |
| `npm run verify` | Denetim + derleme + testler (yayından önce çalıştır). |

`dist/` klasörü herhangi bir statik barındırmaya (Netlify, Vercel, Cloudflare Pages, GitHub Pages…) yüklenebilir.

## Yeni ajan ekleme

1. `src/content/agents/_yeni-ajan-sablonu.md` dosyasını kopyala ve ajanın adıyla kaydet, örneğin `src/content/agents/kurgucu.md`.
2. Üst bilgideki alanları doldur. Her alanın yanında açıklaması var.
3. `---` satırının altına şablonun tamamını yaz. "Şablonu kopyala" düğmesi tam olarak bu metni kopyalar.
4. `draft: true` satırını sil ya da `false` yap.
5. `npm run verify` ile denetle. Eksik ya da hatalı bir alan varsa hangi dosyada ve hangi alanda olduğunu söyler.

Yeni kategori gerekiyorsa `src/content/categories.yaml` dosyasına bir öğe ekle.

İsteğe bağlı alanlar (`license`, `tools`, `platformTests`, `steps`, `example.exchange`, `example.highlight`) yalnızca doldurulduğunda sayfada görünür. Kaynak GitHub ise `source.type: github` ve depo bilgilerini yaz; yalnızca gerçekten yaptığın testleri `platformTests` altına ekle.

## Nerede ne var?

| Dosya | İçerik |
| --- | --- |
| `src/content/agents/*.md` | Ajanlar: bir dosya = bir ajan |
| `src/content/categories.yaml` | Kategoriler |
| `src/content.config.ts` | Ajan alanlarının şeması |
| `src/styles/tokens.css` | Renk, yazı tipi, boşluk ve hareket ayarlarının tamamı |
| `src/components/Logo.astro` | Logo |
| `src/components/AgentFace.astro` | Ajan yüzleri (her ajana ayrı karakter) |
| `src/components/AgentScene.astro` | Ajan sahneleri (ajanın yüzü + işinin nesneleri) |
| `src/components/Character.astro` | Ağaçkakan: markanın yüzü (ajanlarda kullanılmaz) |
| `src/components/home/` | Ana sayfa bölümleri (kahraman, ajanlar, şerit, akış, örnekler, adımlar, SSS) |
| `src/config/site.ts` | Limon şeritte tanıtılan ajan (`spotlightAgent`) ve "Fikirden yayına" sırası (`workflow`) |
| `src/i18n/tr.ts` | Arayüz metinleri |
| `src/pages/index.astro` | Ana sayfa / kütüphane |
| `src/pages/ajanlar/[slug].astro` | Ajan detay sayfası |
| `tests/site.test.mjs` | Derlenmiş siteyi denetleyen testler |

## Tasarım

- **Palet:** `#38265B` koyu mor · `#7349D3` mor · `#DEF03E` limon · `#FAF8FF` lavanta beyaz. Tüm renkler `src/styles/tokens.css` içinde; koyu mor alanlar `.on-dark` sınıfıyla kendi renklerine geçer.
- **Koyu tema:** Ziyaretçinin sistem ayarını izler; kenar çubuğundaki "Koyu tema" anahtarı (mobilde üst çubuktaki güneş/ay simgesi) bunu geçersiz kılar ve seçim tarayıcıda saklanır. Koyu renkler `src/styles/tokens.css` içindeki `:root[data-theme='dark']` bölümünde.
- **Logo:** `public/brand/kurcalab-logo.png` (saydam, kırpılmış). Asıl dosya `brand/kurcalab-logo-orijinal.png`. Koyu tema için koyu mor kısımları lavanta beyaza çevrilmiş kopya: `public/brand/kurcalab-logo-koyu-tema.png` (resmî bir koyu zemin logosu gelirse onunla değiştir).
- **Yazı tipleri:** Başlıklar Figtree (`@fontsource-variable/figtree`), gövde Poppins (`@fontsource/poppins`); ikisi de siteyle birlikte sunulur ve Türkçe harflerin tamamını içerir. Figtree, Adelphi PE Variable'ın yerine seçildi: Adobe web projesinin varsayılan karakter seti ğ, ı, İ, ş harflerini içermediği için bu harfler başka yazı tipiyle görünüyordu. Adelphi'ye dönme adımları `src/config/site.ts` içinde.
- **Marka karakteri:** Ağaçkakan markanın yüzüdür; kahraman alanında, kenar çubuğunda ve kapanış bölümünde görünür. Asıl görsel `brand/kurcalab-karakter-orijinal.webp`, zemini temizlenmiş kopyası `src/assets/character/kurcalab-karakter.png`.
- **Ajan yüzleri:** Her ajanın kendi yüzü vardır ve ajan dosyasındaki `face` alanından kurulur: biçim (`cloud`, `square`, `triangle`, `flower`, `heart`), renk (`violet`, `ink`, `lime`, `lilac`, `lavender`), gözler (`dots`, `pause`, `sleepy`) ve aksesuarlar (`beret`, `glasses`, `bowtie`). İki ajan aynı yüzü kullanırsa testler uyarır.
- **Ajan sahneleri:** `src/components/AgentScene.astro`, ajanın yüzünü işinin nesneleriyle birlikte gösterir. Nesneler `icon` alanına göre seçilir: `clapperboard` (Reels telefonu), `scissors` (kurgu çizelgesi), `pen` (düzeltilmiş belge), `calendar` (takvim); diğer simgeler genel bir sahne açar. Zemin rengi, yüzün rengine göre karşıt seçilir.
- **Ana sayfa örnekleri:** "Ajanlar iş başında" bölümü, her ajanın `example.highlight` alanını o işin biçiminde gösterir.
