---
# YENİ AJAN NASIL EKLENİR?
# 1. Bu dosyayı kopyala ve adını değiştir: ör. yorumcu.md  ("_" ile başlayan dosyalar yayınlanmaz)
# 2. Aşağıdaki alanları doldur. Zorunlu olanlar işaretli.
# 3. "---" satırının altına şablonun tamamını yaz. Ziyaretçi "Şablonu kopyala"ya bastığında tam olarak bu metin kopyalanır.
# 4. Hazır değilse "draft: true" bırak: yalnızca geliştirme sunucusunda görünür.

slug: yorumcu                      # zorunlu · adres: /ajanlar/yorumcu/
name: Yorumcu                      # zorunlu · görevine göre kısa Türkçe ad
category: icerik-uretimi           # zorunlu · src/content/categories.yaml içindeki id
outcome: "Gelen yorumlara senin üslubunda yanıt taslakları hazırla."   # zorunlu · tek satır, somut sonuç
summary: "Ajanın ne yaptığını iki üç cümleyle anlat."                 # zorunlu
icon: message                      # isteğe bağlı · Icon.astro'daki adlardan biri; clapperboard, scissors, pen ve calendar özel sahne açar
# character: kulaklik              # isteğe bağlı · kategori karakteri yerine bu ajana özel karakter
#                                  # (kalem, megafon, kulaklik, buyutec, saat, tuy-kalem, bere, vr, gozluk)
face:                              # isteğe bağlı · yalnızca kategorinin karakteri yoksa kullanılan çizilmiş yüz
  shape: heart                     # cloud | square | triangle | flower | heart
  color: lavender                  # violet | ink | lime | lilac | lavender
  eyes: dots                       # dots | pause | sleepy
  accessories: []                  # beret, glasses, bowtie
order: 5                           # isteğe bağlı · kütüphanedeki sıra
draft: true                        # yayına almak için false yap ya da satırı sil

steps:                             # isteğe bağlı · ajanın çalışma adımları
  - "Birinci adım."
  - "İkinci adım."

inputs:                            # zorunlu · en az bir girdi
  - label: Yorumlar
    description: "Yanıtlamak istediğin yorumlar."
    required: true
  - label: Üslup örneği
    description: "İsteğe bağlı bir örnek."
    required: false

example:                           # zorunlu
  title: "Örneğin konusu"
  highlight: "Ana sayfadaki önizlemede görünecek kısa alıntı (isteğe bağlı)."
  input: |
    Ziyaretçinin yazacağı örnek mesaj.
  exchange: []                     # isteğe bağlı ara yazışma: [{ agent: "...", user: "..." }]
  output: |
    Ajanın teslim ettiği örnek sonuç.

source:                            # zorunlu
  type: kurcalab                   # Kurcalab orijinali
# GitHub'dan uyarlandıysa yukarıdakinin yerine:
#   type: github
#   repo: kullanici/depo
#   url: https://github.com/kullanici/depo
#   author: Yazarın adı
#   note: "Şabloncu ile Türkçeye uyarlandı."

# license:                         # isteğe bağlı
#   name: MIT
#   url: https://github.com/kullanici/depo/blob/main/LICENSE

# tools:                           # isteğe bağlı · sohbet dışında gereken araçlar
#   - name: Araç adı
#     purpose: Ne için gerekli
#     url: https://...
#     required: true

# platformTests:                   # isteğe bağlı · yalnızca gerçekten test ettiysen
#   - platform: ChatGPT
#     model: GPT-…
#     date: 2026-12-01
#     result: works                # works | partial | fails
#     notes: Kısa not.
---
# Yorumcu

Şablonun tamamını buraya yaz.
