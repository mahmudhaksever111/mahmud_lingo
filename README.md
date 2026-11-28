# Mahmud Lingo

İslami yaşam ve değerler üzerinden İngilizce öğreten bir uygulama. Beş ünitede 20 ders (her derste 15 alıştırma), seviye atlamak için ünite testleri, çoktan seçmeli ve yazılı alıştırmalar, tarayıcı destekliyorsa sesli okuma, tekrar, puan, günlük hedef ve öğrenme serisi içerir. İlerleme tarayıcıda saklanır.

Görevler, sırasıyla 1, 3 ve 6 farklı ders tamamlandığında ödül verir. Her ödülde 30 puan, 10 uygulama içi mücevher ve bir sonraki tamamlanan dersin puanını ikiye katlayan bir iksir bulunur.

## Arayüz dili

**Interface language** menüsünden İngilizce, Türkçe, İspanyolca, Fransızca, Almanca, Arapça ve Uygurca seçilebilir. Bu yedi dil uygulamayla birlikte gelir. Diğer seçenekler tarayıcının yerleşik Translator API desteğine ve ilgili dil paketine bağlıdır. İlk seçimde tarayıcı bir dil paketi indirebilir. Başarılı çeviriler ve seçilen dil tarayıcıda saklanır. Arayüz dili değiştiğinde aynı İngilizce kursu ve ders ilerlemesi kullanılır.

## Yerel geliştirme

Proje dizininde `python3 -m http.server 8000` çalıştır ve tarayıcıda `http://localhost:8000` adresini aç.

## Vercel

GitHub deposunu Vercel'e aktar ve kök dizini proje dizini olarak bırak. `vercel.json` statik yayını yapılandırır. Ortam değişkeni veya bağımlılık kurulumu gerekmez.
