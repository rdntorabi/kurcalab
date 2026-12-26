# Kurcalab tasarım sistemi

Hedef: yapay zekâ ile ilgilenen herkesin güvenle kullanacağı sakin, hızlı taranan bir kaynak. Palet ve karakterler markanın; geri kalan her şey içeriğin önünden çekilir.

## Referanslardan ne aldık?

| Referanstaki kalıp | Neden işe yarıyor | Kurcalab'daki karşılığı |
| --- | --- | --- |
| Solda sabit, etiketli menü; etkin öğe çerçeveli | Görünen menü daha kolay bulunur; kişi nerede olduğunu hep bilir | Kenar çubuğu: sayfalar + kategoriler. Kategoriler aynı zamanda süzgeçtir |
| Üstte ince araç çubuğu | Her sayfada aynı yerde duran araçlar öğrenilir | Arama (`/` tuşu) solda, tema düğmesi sağda |
| Metin solda, büyük karakter sağda afiş; eylem sol altta | Göz başlıktan düğmeye tek çizgide iner | `.banner`: ana sayfa, ajan sayfası ve 404 |
| Afişin yanında dar eylem paneli (dolu düğme üstte, çerçeveli altta) | Karar noktası tek yerde ve içerikle yarışmıyor | Ana sayfada yeni ajan; ajan sayfasında kaydırırken de görünen "Şablonu kopyala" |
| Küçük görselli yatay kartlar | Bir bakışta daha çok seçenek taranır | Ajan kütüphanesi |
| Altında bilgi çubuğu ve kare düğme olan uzun kutular | Az sayıda, öne çıkan yol | "Fikirden yayına" adımları |
| Satır satır liste | Karşılaştırması kolay | "Ajanlar iş başında" |

**Bilerek almadıklarımız:** geri sayım, çevrimiçi sayacı, ödül ve bakiye göstergeleri, kendiliğinden dönen karuseller, yalnızca simgeden oluşan menü. İlk grup acele ettirir ve güveni azaltır; simge menüsü ise anlamı gizler.

## Kurallar

1. **Bir ekranda bir limon düğme.** Limon (`.btn--primary`) yalnızca sayfanın ana eylemidir: keşfet ya da kopyala. İkinci önemli eylem mor (`.btn--secondary`), diğerleri çerçeveli (`.btn`).
2. **Mor = konum ve etkileşim.** Etkin menü, seçili süzgeç, bağlantı, üzerine gelme.
3. **Yüzeyler düz.** Panelleri gölge değil 1 piksellik çizgi ayırır. Degrade yalnızca `.banner` ve karakter zemininde.
4. **Köşeler küçük.** 4 / 6 / 10 px. Hap biçimli düğme ve etiket yok.
5. **Tek yazı tipi.** Figtree; hiyerarşi boyut ve 500/600 kalınlıkla kurulur. Tamamı büyük harf etiket yok.
6. **Karakterler tek başına.** Sakin, tek renkli zeminde; yanında yıldız, küre ya da süs olmadan. Ağaçkakan yalnızca markayı temsil eder: ana sayfa afişi ve 404.
7. **Hareket yanıt içindir.** Kendiliğinden oynayan animasyon yok.
8. **Dokunma hedefi en az 44 px;** odak halkası her zaman görünür; iki temada da metin karşıtlığı en az 4,5:1.

## Yerleşim

```
≥ 64rem                                      < 64rem
┌────────┬───────────────────────────────┐   ┌──────────────────────┐
│ logo   │ arama                    tema │   │ logo  arama     tema │
│ sayfa- ├──────────────────────┬────────┤   ├──────────────────────┤
│ lar    │ afiş                 │ eylem  │   │ afiş                 │
│ kate-  ├──────────────────────┴────────┤   │ eylem paneli         │
│ goriler│ içerik                        │   │ içerik               │
└────────┴───────────────────────────────┘   ├──────────────────────┤
                                             │ alt menü (4 öğe)     │
                                             └──────────────────────┘
```

Kategoriler dar ekranda kütüphanenin üstünde kaydırılan süzgeç satırına dönüşür.

## Dosyalar

- Değişkenler: `src/styles/tokens.css`
- Ortak parçalar (`.btn`, `.panel`, `.banner`, `.section`, `.tag`): `src/styles/global.css`
- Kabuk (kenar çubuğu, araç çubuğu, alt menü): `src/layouts/BaseLayout.astro`
