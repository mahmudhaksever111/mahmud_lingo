# Mahmud Lingo

İslami yaşam ve değerler üzerinden İngilizce öğreten bir uygulama. Beş ünitede 20 ders (her derste 15 alıştırma), seviye atlamak için ünite testleri, çoktan seçmeli alıştırmalar, tarayıcı destekliyorsa konuşma pratiği, tekrar, puan, günlük hedef ve öğrenme serisi içerir. İlerleme tarayıcıda saklanır.

Görevler, sırasıyla 1, 3 ve 6 farklı ders tamamlandığında ödül verir. Her ödülde 30 puan, 10 uygulama içi mücevher ve bir sonraki tamamlanan dersin puanını ikiye katlayan bir iksir bulunur.

## Arayüz dili

**Arayüz dili** ve **Öğrenilecek dil** menülerinde Türkçe, İngilizce, Uygurca ve Arapça bulunur. Arayüz dilini değiştirmek ders ilerlemesini değiştirmez.

## Paylaşım bağlantısı

Dil veya tema menüsünden seçim yaptığında adres çubuğu iki seçimi de içerir. Adresi kopyalayabilir veya site adresine `?lang=tr&theme=dark` gibi parametreler ekleyebilirsin. Bağlantıdaki geçerli seçimler, alıcının tarayıcıda kayıtlı tercihlerini değiştirmeden o sayfa açılışında öncelik kazanır. İki parametre de isteğe bağlıdır.

- `lang` için `tr`, `en`, `ug` veya `ar` kullan.
- `theme` için `islamic`, `rainbow`, `light`, `dark`, `ocean`, `forest`, `lavender`, `sunset` veya `system` kullan.

## Yerel geliştirme

Proje dizininde `python3 -m http.server 8000` çalıştır ve tarayıcıda `http://localhost:8000` adresini aç.

## Vercel

GitHub deposunu Vercel'e aktar ve kök dizini proje dizini olarak bırak. `vercel.json` statik yayını yapılandırır. Ortam değişkeni veya bağımlılık kurulumu gerekmez.
