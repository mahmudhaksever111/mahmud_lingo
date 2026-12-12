# Mahmud Lingo

İngilizce, Türkçe, Uygurca ve Arapça öğreten bir uygulama. Her dilde beş ünitede 20 ana ders ve ders başına 15 soru bulunur. Ünite atlama testleri, karışık alıştırmalar ve düşük doğrulukla tamamlanan konulara öncelik veren ek pekiştirme turları dört dilde de çalışır. Hikâyeler tamamlandıkça açılır. Metin her zaman ekranda kalır ve cihazda uygun bir ses varsa **Sesli oku** düğmesiyle dinlenebilir. İlerleme tarayıcıda saklanır.

Görevler, sırasıyla 1, 3 ve 6 farklı ders tamamlandığında ödül verir. Her ödülde 30 puan, 10 uygulama içi mücevher ve bir sonraki tamamlanan dersin puanını ikiye katlayan bir iksir bulunur.

## Arayüz dili

**Öğrenilecek dil** menüsünde Türkçe, İngilizce, Uygurca ve Arapça bulunur. **Interface language** menüsünde İngilizce, Türkçe, İspanyolca, Fransızca, Almanca, Arapça ve Uygurca uygulamayla birlikte gelir. Diğer arayüz dilleri tarayıcının yerleşik çeviri desteğine bağlıdır. Arayüz dilini değiştirmek ders ilerlemesini değiştirmez.

## Paylaşım bağlantısı

Dil veya tema menüsünden seçim yaptığında adres çubuğu iki seçimi de içerir. Adresi kopyalayabilir veya site adresine `?lang=tr&theme=dark` gibi parametreler ekleyebilirsin. Bağlantıdaki geçerli seçimler, alıcının tarayıcıda kayıtlı tercihlerini değiştirmeden o sayfa açılışında öncelik kazanır. İki parametre de isteğe bağlıdır.

- `lang` için yerleşik arayüz dilleri `en`, `tr`, `es`, `fr`, `de`, `ar` ve `ug`. Diğer arayüz dilleri bağlantıdan açıldığında alıcının tarayıcısında çevirinin önceden kaydedilmiş olması gerekir.
- `theme` için `islamic`, `rainbow`, `light`, `dark`, `ocean`, `forest`, `lavender`, `sunset` veya `system` kullan.

## Yerel geliştirme

Proje dizininde `python3 -m http.server 8000` çalıştır ve tarayıcıda `http://localhost:8000` adresini aç.

## Vercel

GitHub deposunu Vercel'e aktar ve kök dizini proje dizini olarak bırak. `vercel.json` statik yayını yapılandırır. Ortam değişkeni veya bağımlılık kurulumu gerekmez.
