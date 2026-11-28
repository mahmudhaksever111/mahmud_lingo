# Mahmud Lingo

İslami yaşam ve değerler üzerinden İngilizce öğreten bir uygulama. Beş ünitede 20 ders (her derste 15 alıştırma), seviye atlamak için ünite testleri, çoktan seçmeli ve yazılı alıştırmalar, tarayıcı destekliyorsa sesli okuma, tekrar, puan, günlük hedef ve öğrenme serisi içerir. İlerleme tarayıcıda saklanır.

Görevler, sırasıyla 1, 3 ve 6 farklı ders tamamlandığında ödül verir. Her ödülde 30 puan, 10 uygulama içi mücevher ve bir sonraki tamamlanan dersin puanını ikiye katlayan bir iksir bulunur.

## Arayüz dili

**Interface language** menüsünden İngilizce, Türkçe, İspanyolca, Fransızca, Almanca, Arapça ve Uygurca seçilebilir. Bu yedi dil uygulamayla birlikte gelir. Diğer seçenekler tarayıcının yerleşik Translator API desteğine ve ilgili dil paketine bağlıdır. İlk seçimde tarayıcı bir dil paketi indirebilir. Başarılı çeviriler ve seçilen dil tarayıcıda saklanır. Arayüz dili değiştiğinde aynı İngilizce kursu ve ders ilerlemesi kullanılır.

## Paylaşım bağlantısı

Dil veya tema menüsünden seçim yaptığında adres çubuğu iki seçimi de içerir. Adresi kopyalayabilir veya site adresine `?lang=tr&theme=dark` gibi parametreler ekleyebilirsin. Bağlantıdaki geçerli seçimler, alıcının tarayıcıda kayıtlı tercihlerini değiştirmeden o sayfa açılışında öncelik kazanır. İki parametre de isteğe bağlıdır.

- `lang` için her alıcıda açılan yerleşik diller `en`, `tr`, `es`, `fr`, `de`, `ar` ve `ug`. Diğer diller bağlantıdan açıldığında alıcının tarayıcısında çevirinin önceden kaydedilmiş olması gerekir.
- `theme` için `islamic`, `rainbow`, `light`, `dark`, `ocean`, `forest`, `lavender`, `sunset` veya `system` kullan.

## Yerel geliştirme

Proje dizininde `python3 -m http.server 8000` çalıştır ve tarayıcıda `http://localhost:8000` adresini aç.

## Vercel

GitHub deposunu Vercel'e aktar ve kök dizini proje dizini olarak bırak. `vercel.json` statik yayını yapılandırır. Ortam değişkeni veya bağımlılık kurulumu gerekmez.
