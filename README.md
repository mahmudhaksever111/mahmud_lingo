# Mahmud Lingo

Başlangıç seviyesinde bir İngilizce öğrenme uygulaması. Dört ünitede 16 ders (her derste 15 alıştırma), seviye atlamak için ünite testleri, çoktan seçmeli ve yazılı alıştırmalar, tarayıcı destekliyorsa sesli okuma, tekrar, XP, günlük hedef ve öğrenme serisi içerir. İlerleme tarayıcıda saklanır.

## Arayüz dili

**Interface language** menüsünden İngilizce, Türkçe, İspanyolca, Fransızca, Almanca ve Arapça seçilebilir. Bu altı dil uygulamayla birlikte gelir. Diğer seçenekler tarayıcının yerleşik Translator API desteğine ve ilgili dil paketine bağlıdır. İlk seçimde tarayıcı bir dil paketi indirebilir. Başarılı çeviriler ve seçilen dil tarayıcıda saklanır. Arayüz dili değiştiğinde aynı İngilizce kursu ve ders ilerlemesi kullanılır.

## Yerel geliştirme

Proje dizininde `python3 -m http.server 8000` çalıştır ve tarayıcıda `http://localhost:8000` adresini aç.

## Vercel

GitHub deposunu Vercel'e aktar ve kök dizini proje dizini olarak bırak. `vercel.json` statik yayını yapılandırır. Ortam değişkeni veya bağımlılık kurulumu gerekmez.
