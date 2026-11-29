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
character: kulaklik                # zorunlu · ajanın karakteri; her ajanınki farklı olmalı
                                   # boştakiler: kalem, megafon, kulaklik, buyutec, tuy-kalem
                                   # (yeni karakter: src/lib/characters.ts + src/assets/characters/)
