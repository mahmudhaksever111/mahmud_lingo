import { uyghurCourse } from './course-ug.js';

// Turkish course fragments followed by their Spanish, French, German and Arabic translations.
// English text that the learner is practising stays in the lesson source.
const fragments = `Günaydın	Buenos días	Bonjour	Guten Morgen	صباح الخير
İyi akşamlar	Buenas tardes	Bonsoir	Guten Abend	مساء الخير
İyi geceler	Buenas noches	Bonne nuit	Gute Nacht	تصبح على خير
Hoşça kal	Adiós	Au revoir	Auf Wiedersehen	إلى اللقاء
Lütfen	Por favor	S’il vous plaît	Bitte	من فضلك
Üzgünüm	Lo siento	Je suis désolé	Es tut mir leid	أنا آسف
Rica ederim	De nada	De rien	Gern geschehen	عفوًا
Tanıştığıma memnun oldum	Encantado de conocerte	Ravi de te rencontrer	Freut mich, dich kennenzulernen	سعدت بلقائك
Nasılsın?	¿Cómo estás?	Comment vas-tu ?	Wie geht es dir?	كيف حالك؟
İyiyim	Estoy bien	Je vais bien	Mir geht es gut	أنا بخير
Adın ne?	¿Cómo te llamas?	Comment t’appelles-tu ?	Wie heißt du?	ما اسمك؟
Sonra görüşürüz	Hasta luego	À plus tard	Bis später	أراك لاحقًا
Kahve	Café	Café	Kaffee	قهوة
Çay	Té	Thé	Tee	شاي
Ekmek	Pan	Pain	Brot	خبز
Peynir	Queso	Fromage	Käse	جبن
Yumurta	Huevo	Œuf	Ei	بيضة
Çorba	Sopa	Soupe	Suppe	حساء
Şeker	Azúcar	Sucre	Zucker	سكر
Şekersiz olsun, lütfen	Sin azúcar, por favor	Sans sucre, s’il vous plaît	Ohne Zucker, bitte	بدون سكر، من فضلك
Bir bardak su	Un vaso de agua	Un verre d’eau	Ein Glas Wasser	كوب من الماء
Biraz ekmek istiyorum	Quiero un poco de pan	Je voudrais un peu de pain	Ich möchte etwas Brot	أريد بعض الخبز
Hesap, lütfen	La cuenta, por favor	L’addition, s’il vous plaît	Die Rechnung, bitte	الحساب، من فضلك
Biraz kahve alabilir miyim?	¿Me pone un poco de café?	Puis-je avoir un peu de café ?	Kann ich etwas Kaffee bekommen?	هل يمكنني الحصول على بعض القهوة؟
Düz git	Sigue recto	Va tout droit	Geh geradeaus	اذهب مباشرة
Sağa dön	Gira a la derecha	Tourne à droite	Bieg nach rechts ab	انعطف يمينًا
Burada dur	Detente aquí	Arrête-toi ici	Halte hier an	توقّف هنا
Park nerede?	¿Dónde está el parque?	Où est le parc ?	Wo ist der Park?	أين الحديقة؟
İstasyon yakın	La estación está cerca	La gare est proche	Der Bahnhof ist in der Nähe	المحطة قريبة
Müze uzak	El museo está lejos	Le musée est loin	Das Museum ist weit weg	المتحف بعيد
Bankanın yanında	Al lado del banco	À côté de la banque	Neben der Bank	بجانب البنك
Okulun karşısında	Enfrente de la escuela	En face de l’école	Gegenüber der Schule	مقابل المدرسة
Sol tarafta	A la izquierda	À gauche	Auf der linken Seite	على الجانب الأيسر
Sağ tarafta	A la derecha	À droite	Auf der rechten Seite	على الجانب الأيمن
Yakında bir otobüs durağı var mı?	¿Hay una parada de autobús cerca?	Y a-t-il un arrêt de bus à proximité ?	Gibt es eine Bushaltestelle in der Nähe?	هل توجد محطة حافلات قريبة؟
Kütüphaneye nasıl giderim?	¿Cómo llego a la biblioteca?	Comment aller à la bibliothèque ?	Wie komme ich zur Bibliothek?	كيف أذهب إلى المكتبة؟
Kahvaltı yaparım	Desayuno	Je prends mon petit-déjeuner	Ich frühstücke	أتناول الفطور
Dişlerimi fırçalarım	Me cepillo los dientes	Je me brosse les dents	Ich putze mir die Zähne	أفرّش أسناني
Okula giderim	Voy a la escuela	Je vais à l’école	Ich gehe zur Schule	أذهب إلى المدرسة
Eve gelirim	Llego a casa	Je rentre à la maison	Ich komme nach Hause	أعود إلى المنزل
Ödevimi yaparım	Hago los deberes	Je fais mes devoirs	Ich mache meine Hausaufgaben	أحل واجباتي
Yatağa giderim	Me voy a la cama	Je vais me coucher	Ich gehe ins Bett	أذهب إلى الفراش
Her sabah su içerim	Bebo agua cada mañana	Je bois de l’eau chaque matin	Ich trinke jeden Morgen Wasser	أشرب الماء كل صباح
Akşam yemeğini evde yaparım	Preparo la cena en casa	Je prépare le dîner à la maison	Ich koche zu Hause Abendessen	أعدّ العشاء في المنزل
Genellikle okula yürüyerek giderim	Normalmente voy a la escuela a pie	D’habitude, je vais à l’école à pied	Ich gehe normalerweise zu Fuß zur Schule	عادةً أذهب إلى المدرسة مشيًا
Kahvaltıyı hiç atlamam	Nunca me salto el desayuno	Je ne saute jamais le petit-déjeuner	Ich lasse das Frühstück nie aus	لا أفوّت الفطور أبدًا
Yatmadan önce kitap okurum	Leo antes de acostarme	Je lis avant de me coucher	Ich lese vor dem Schlafengehen	أقرأ قبل النوم
Akşam yemeğinden sonra ders çalışırım	Estudio después de cenar	J’étudie après le dîner	Ich lerne nach dem Abendessen	أدرس بعد العشاء
Bir	Uno	Un	Eins	واحد
İki	Dos	Deux	Zwei	اثنان
Dört	Cuatro	Quatre	Vier	أربعة
Altı	Seis	Six	Sechs	ستة
Sekiz	Ocho	Huit	Acht	ثمانية
Dokuz	Nueve	Neuf	Neun	تسعة
On bir	Once	Onze	Elf	أحد عشر
On iki	Doce	Douze	Zwölf	اثنا عشر
Üç kalemim var	Tengo tres lápices	J’ai trois crayons	Ich habe drei Bleistifte	لديّ ثلاثة أقلام رصاص
Masada iki kitap var	Hay dos libros en la mesa	Il y a deux livres sur la table	Auf dem Tisch liegen zwei Bücher	هناك كتابان على الطاولة
Altı artı iki sekiz eder	Seis más dos son ocho	Six plus deux font huit	Sechs plus zwei ergibt acht	ستة زائد اثنين يساوي ثمانية
Beyaz	Blanco	Blanc	Weiß	أبيض
Siyah	Negro	Noir	Schwarz	أسود
Mor	Morado	Violet	Lila	بنفسجي
Turuncu	Naranja	Orange	Orange	برتقالي
Pembe	Rosa	Rose	Rosa	وردي
Kahverengi	Marrón	Marron	Braun	بني
Açık mavi	Azul claro	Bleu clair	Hellblau	أزرق فاتح
Koyu yeşil	Verde oscuro	Vert foncé	Dunkelgrün	أخضر داكن
İki ayakkabı da siyah	Los dos zapatos son negros	Les deux chaussures sont noires	Beide Schuhe sind schwarz	الحذاءان أسودان
Çantam yeşil ve beyaz	Mi bolso es verde y blanco	Mon sac est vert et blanc	Meine Tasche ist grün und weiß	حقيبتي خضراء وبيضاء
Bisikletin ne renk?	¿De qué color es tu bicicleta?	De quelle couleur est ton vélo ?	Welche Farbe hat dein Fahrrad?	ما لون دراجتك؟
Anne	Madre	Mère	Mutter	أم
Büyükanne	Abuela	Grand-mère	Großmutter	جدة
Büyükbaba	Abuelo	Grand-père	Großvater	جد
Anne ve baba	Padres	Parents	Eltern	الوالدان
Kuzen	Primo	Cousin	Cousin	ابن العم
İki kız kardeşim var	Tengo dos hermanas	J’ai deux sœurs	Ich habe zwei Schwestern	لديّ أختان
Erkek kardeşi on yaşında	Su hermano tiene diez años	Son frère a dix ans	Ihr Bruder ist zehn Jahre alt	عمر أخيها عشر سنوات
Büyükanne ve büyükbabamızla yaşıyoruz	Vivimos con nuestros abuelos	Nous vivons avec nos grands-parents	Wir wohnen bei unseren Großeltern	نعيش مع جدنا وجدّتنا
Kız kardeşimin adı Ada	Mi hermana se llama Ada	Ma sœur s’appelle Ada	Meine Schwester heißt Ada	اسم أختي آدا
Erkek kardeşin var mı?	¿Tienes hermanos?	As-tu des frères ?	Hast du Brüder?	هل لديك إخوة؟
Bu ailemin bir fotoğrafı	Esta es una foto de mi familia	C’est une photo de ma famille	Das ist ein Foto meiner Familie	هذه صورة لعائلتي
At	Caballo	Cheval	Pferd	حصان
Ördek	Pato	Canard	Ente	بطة
Balık	Pez	Poisson	Fisch	سمكة
Kaplumbağa	Tortuga	Tortue	Schildkröte	سلحفاة
Bir kuşun iki kanadı vardır	Un pájaro tiene dos alas	Un oiseau a deux ailes	Ein Vogel hat zwei Flügel	للطائر جناحان
Köpek masanın altında	El perro está debajo de la mesa	Le chien est sous la table	Der Hund ist unter dem Tisch	الكلب تحت الطاولة
Balık yürüyebilir mi?	¿Puede caminar un pez?	Un poisson peut-il marcher ?	Kann ein Fisch laufen?	هل تستطيع السمكة المشي؟
Tavşanların uzun kulakları vardır	Los conejos tienen las orejas largas	Les lapins ont de longues oreilles	Kaninchen haben lange Ohren	للأرانب آذان طويلة
Kedim senin köpeğinden daha küçük	Mi gato es más pequeño que tu perro	Mon chat est plus petit que ton chien	Meine Katze ist kleiner als dein Hund	قطتي أصغر من كلبك
Gölette üç ördek var	Hay tres patos en el estanque	Il y a trois canards dans l’étang	Im Teich sind drei Enten	هناك ثلاث بطات في البركة
İki at da hızlı koşabilir	Los dos caballos pueden correr rápido	Les deux chevaux peuvent courir vite	Beide Pferde können schnell laufen	كلا الحصانين يستطيع الركض بسرعة
Yatağın yanında bir lamba var	Hay una lámpara al lado de la cama	Il y a une lampe à côté du lit	Neben dem Bett steht eine Lampe	هناك مصباح بجانب السرير
Anahtarlar masanın üstünde	Las llaves están sobre la mesa	Les clés sont sur la table	Die Schlüssel liegen auf dem Tisch	المفاتيح على الطاولة
Çanta kapının arkasında	El bolso está detrás de la puerta	Le sac est derrière la porte	Die Tasche ist hinter der Tür	الحقيبة خلف الباب
Üst katta banyo var mı?	¿Hay un baño arriba?	Y a-t-il une salle de bain à l’étage ?	Gibt es oben ein Badezimmer?	هل يوجد حمام في الطابق العلوي؟
Mutfakta iki sandalye var	Hay dos sillas en la cocina	Il y a deux chaises dans la cuisine	In der Küche stehen zwei Stühle	يوجد كرسيان في المطبخ
Pencereyi açık bırakma	No dejes la ventana abierta	Ne laisse pas la fenêtre ouverte	Lass das Fenster nicht offen	لا تترك النافذة مفتوحة
Işığı kapatabilir misin?	¿Puedes apagar la luz?	Peux-tu éteindre la lumière ?	Kannst du das Licht ausschalten?	هل يمكنك إطفاء الضوء؟
Kanepe pencerelerin arasında	El sofá está entre las ventanas	Le canapé est entre les fenêtres	Das Sofa steht zwischen den Fenstern	الأريكة بين النوافذ
Odam seninkinden daha küçük	Mi habitación es más pequeña que la tuya	Ma chambre est plus petite que la tienne	Mein Zimmer ist kleiner als deins	غرفتي أصغر من غرفتك
Bahçemiz yok	No tenemos jardín	Nous n’avons pas de jardin	Wir haben keinen Garten	ليست لدينا حديقة
Kitaplar en üst rafta	Los libros están en el estante de arriba	Les livres sont sur l’étagère du haut	Die Bücher stehen im obersten Regal	الكتب على الرف الأعلى
Kalemini sıranın üzerine koy	Pon tu lápiz sobre el pupitre	Pose ton crayon sur le bureau	Leg deinen Bleistift auf den Tisch	ضع قلم الرصاص على الطاولة
Defterini henüz kapatma	No cierres el cuaderno todavía	Ne ferme pas encore ton cahier	Mach dein Heft noch nicht zu	لا تغلق دفترك بعد
Soruyu tekrar edebilir misin?	¿Puedes repetir la pregunta?	Peux-tu répéter la question ?	Kannst du die Frage wiederholen?	هل يمكنك تكرار السؤال؟
Defterimi evde bıraktım	Me dejé el cuaderno en casa	J’ai laissé mon cahier à la maison	Ich habe mein Heft zu Hause gelassen	تركت دفتري في المنزل
Öğle yemeğinden önce İngilizce dersimiz var	Tenemos inglés antes de comer	Nous avons cours d’anglais avant le déjeuner	Wir haben vor dem Mittagessen Englisch	لدينا درس إنجليزي قبل الغداء
Ders için yeni bir deftere ihtiyacım var	Necesito un cuaderno nuevo para la clase	J’ai besoin d’un nouveau cahier pour le cours	Ich brauche ein neues Heft für den Unterricht	أحتاج إلى دفتر جديد للدرس
Yanında kim oturuyor?	¿Quién se sienta a tu lado?	Qui est assis à côté de toi ?	Wer sitzt neben dir?	من يجلس بجانبك؟
Sıramda hiç kalem yok	No hay lápices en mi pupitre	Il n’y a pas de crayons sur mon bureau	Auf meinem Tisch liegen keine Bleistifte	لا توجد أقلام رصاص على طاولتي
Öğretmenimiz tahtaya yazıyor	Nuestro profesor está escribiendo en la pizarra	Notre professeur écrit au tableau	Unser Lehrer schreibt an die Tafel	معلّمنا يكتب على السبورة
Lütfen adını en üste yaz	Escribe tu nombre arriba, por favor	Écris ton nom en haut, s’il te plaît	Schreib bitte deinen Namen ganz oben hin	اكتب اسمك في الأعلى، من فضلك
Kalemini ödünç alabilir miyim?	¿Me prestas tu lápiz?	Puis-je emprunter ton crayon ?	Kann ich deinen Bleistift ausleihen?	هل يمكنني استعارة قلمك الرصاص؟
Salı günleri	Los martes	Le mardi	Dienstags	أيام الثلاثاء
Her cumartesi	Cada sábado	Tous les samedis	Jeden Samstag	كل يوم سبت
Bu perşembe	Este jueves	Ce jeudi	Diesen Donnerstag	هذا الخميس
Hafta içi	Entre semana	En semaine	Unter der Woche	في أيام العمل
Hafta sonu	El fin de semana	Le week-end	Am Wochenende	في عطلة نهاية الأسبوع
Pazartesi salıdan önce gelir	El lunes va antes que el martes	Le lundi vient avant le mardi	Montag kommt vor Dienstag	الاثنين يأتي قبل الثلاثاء
Pazar günü dersimiz yok	No tenemos clase el domingo	Nous n’avons pas cours le dimanche	Wir haben am Sonntag keinen Unterricht	ليس لدينا دروس يوم الأحد
Gelecek cuma görüşürüz	Nos vemos el próximo viernes	À vendredi prochain	Bis nächsten Freitag	أراك يوم الجمعة المقبل
Bugün pazartesi, yani yarın salı	Hoy es lunes, así que mañana es martes	Aujourd’hui, c’est lundi, donc demain c’est mardi	Heute ist Montag, also ist morgen Dienstag	اليوم الاثنين، إذن غدًا الثلاثاء
Genellikle pazar günleri ailemi ziyaret ederim	Normalmente visito a mi familia los domingos	Je rends généralement visite à ma famille le dimanche	Normalerweise besuche ich meine Familie sonntags	عادةً أزور عائلتي أيام الأحد
Cumartesi günleri ne yaparsın?	¿Qué haces los sábados?	Que fais-tu le samedi ?	Was machst du samstags?	ماذا تفعل أيام السبت؟
Saat üç buçuk	Son las tres y media	Il est trois heures et demie	Es ist halb vier	الساعة الثالثة والنصف
Saat dokuzu çeyrek geçiyor	Son las nueve y cuarto	Il est neuf heures et quart	Es ist Viertel nach neun	الساعة التاسعة والربع
Saat yediye çeyrek var	Son las siete menos cuarto	Il est sept heures moins le quart	Es ist Viertel vor sieben	الساعة السابعة إلا ربعًا
Öğle vakti	Al mediodía	À midi	Um zwölf Uhr mittags	عند الظهر
Gece yarısında	A medianoche	À minuit	Um Mitternacht	عند منتصف الليل
Ders saat sekizde başlıyor	La clase empieza a las ocho	Le cours commence à huit heures	Der Unterricht beginnt um acht Uhr	يبدأ الدرس في الساعة الثامنة
Oraya varmak on dakika sürüyor	Se tarda diez minutos en llegar allí	Il faut dix minutes pour y arriver	Man braucht zehn Minuten, um dorthin zu kommen	يستغرق الوصول إلى هناك عشر دقائق
Beş dakikamız kaldı	Nos quedan cinco minutos	Il nous reste cinq minutes	Wir haben noch fünf Minuten	بقيت لدينا خمس دقائق
Saat altıdan önce vardım	Llegué antes de las seis	Je suis arrivé avant six heures	Ich bin vor sechs Uhr angekommen	وصلت قبل الساعة السادسة
Dükkân saat beş buçukta kapanıyor	La tienda cierra a las cinco y media	Le magasin ferme à cinq heures et demie	Der Laden schließt um halb sechs	يغلق المتجر في الساعة الخامسة والنصف
Tren saat kaçta kalkıyor?	¿A qué hora sale el tren?	À quelle heure part le train ?	Wann fährt der Zug ab?	في أي ساعة يغادر القطار؟
Dün hava bulutluydu	Ayer estuvo nublado	Hier, le temps était nuageux	Gestern war es bewölkt	كان الجو غائمًا أمس
Bugün hava dünden daha soğuk	Hoy hace más frío que ayer	Il fait plus froid aujourd’hui qu’hier	Heute ist es kälter als gestern	الجو اليوم أبرد من الأمس
Yağmur yağdığı için şemsiye al	Lleva un paraguas porque está lloviendo	Prends un parapluie parce qu’il pleut	Nimm einen Regenschirm mit, weil es regnet	خذ مظلة لأن المطر يهطل
Yarın kar yağacak mı?	¿Nevará mañana?	Est-ce qu’il va neiger demain ?	Wird es morgen schneien?	هل سيتساقط الثلج غدًا؟
Hava bisiklete binmek için fazla rüzgârlı	Hace demasiado viento para montar en bicicleta	Il y a trop de vent pour faire du vélo	Es ist zu windig zum Radfahren	الرياح قوية جدًا لركوب الدراجة
Hava ısınıyor	Está haciendo más calor	Il fait de plus en plus chaud	Es wird wärmer	الجو يزداد دفئًا
Burada kışın sık sık kar yağar	Aquí nieva a menudo en invierno	Il neige souvent ici en hiver	Hier schneit es im Winter oft	غالبًا ما يتساقط الثلج هنا في الشتاء
Bu öğleden sonra yağmur yağabilir	Puede que llueva esta tarde	Il pourrait pleuvoir cet après-midi	Heute Nachmittag könnte es regnen	قد يهطل المطر بعد الظهر اليوم
Yağmur bir saat önce durdu	Dejó de llover hace una hora	La pluie s’est arrêtée il y a une heure	Vor einer Stunde hat es aufgehört zu regnen	توقف المطر قبل ساعة
Yarın hava nasıl olacak?	¿Qué tiempo hará mañana?	Quel temps fera-t-il demain ?	Wie wird das Wetter morgen?	كيف سيكون الطقس غدًا؟
Hava soğuk olduğu için içeride kaldık	Nos quedamos dentro porque hacía frío	Nous sommes restés à l’intérieur parce qu’il faisait froid	Wir blieben drinnen, weil es kalt war	بقينا في الداخل لأن الجو كان باردًا
Bunu deneyebilir miyim?	¿Puedo probármelo?	Puis-je essayer ça ?	Kann ich das anprobieren?	هل يمكنني تجربة هذا؟
Bunun daha küçük bedeni var mı?	¿Lo tiene en una talla más pequeña?	Avez-vous ça dans une taille plus petite ?	Haben Sie das in einer kleineren Größe?	هل يتوفر هذا بمقاس أصغر؟
Bu pantolon çok uzun	Estos pantalones son demasiado largos	Ce pantalon est trop long	Diese Hose ist zu lang	هذا السروال طويل أكثر من اللازم
Sadece bakıyorum, teşekkürler	Solo estoy mirando, gracias	Je regarde, merci	Ich schaue nur, danke	ألقي نظرة فقط، شكرًا
Daha ucuzu var mı?	¿Hay uno más barato?	Y en a-t-il un moins cher ?	Gibt es eine günstigere Variante?	هل يوجد خيار أرخص؟
Kartla ödeyeceğim	Pagaré con tarjeta	Je vais payer par carte	Ich bezahle mit Karte	سأدفع بالبطاقة
Fiş alabilir miyim, lütfen?	¿Me da el recibo, por favor?	Puis-je avoir un reçu, s’il vous plaît ?	Kann ich bitte eine Quittung bekommen?	هل يمكنني الحصول على إيصال، من فضلك؟
Bu, şundan daha ucuz	Este cuesta menos que ese	Celui-ci coûte moins cher que celui-là	Das hier kostet weniger als das da	هذا أرخص من ذاك
Şu ayakkabılar ne kadar?	¿Cuánto cuestan esos zapatos?	Combien coûtent ces chaussures-là ?	Wie viel kosten die Schuhe da?	كم سعر تلك الأحذية؟
Bu gömleği dün aldım	Compré esta camisa ayer	J’ai acheté cette chemise hier	Ich habe dieses Hemd gestern gekauft	اشتريت هذا القميص أمس
Bu ayakkabıları iade etmek istiyorum	Quisiera devolver estos zapatos	J’aimerais rapporter ces chaussures	Ich möchte diese Schuhe zurückgeben	أريد إرجاع هذه الأحذية
Gitar çalmayı öğreniyorum	Estoy aprendiendo a tocar la guitarra	J’apprends à jouer de la guitare	Ich lerne Gitarre spielen	أتعلّم العزف على الغيتار
Televizyon izlemektense kitap okumayı tercih ederim	Prefiero leer a ver la televisión	Je préfère lire plutôt que regarder la télévision	Ich lese lieber, als fernzusehen	أفضّل القراءة على مشاهدة التلفاز
Kız kardeşim resim çizmede iyidir	A mi hermana se le da bien dibujar	Ma sœur dessine bien	Meine Schwester kann gut zeichnen	أختي تجيد الرسم
Ne sıklıkla tenis oynarsın?	¿Con qué frecuencia juegas al tenis?	À quelle fréquence joues-tu au tennis ?	Wie oft spielst du Tennis?	كم مرة تلعب التنس؟
Haftada iki kez yüzmeye giderim	Voy a nadar dos veces por semana	Je vais nager deux fois par semaine	Ich gehe zweimal pro Woche schwimmen	أذهب للسباحة مرتين في الأسبوع
Geçen yıl resim yapmaya başladım	Empecé a pintar el año pasado	J’ai commencé à peindre l’année dernière	Ich habe letztes Jahr mit dem Malen angefangen	بدأت الرسم العام الماضي
Pratik yapmak için yeterince zamanım yok	No tengo suficiente tiempo para practicar	Je n’ai pas assez de temps pour m’entraîner	Ich habe nicht genug Zeit zum Üben	ليس لدي وقت كافٍ للتدرّب
Satranç oynamak ister misin?	¿Te gustaría jugar al ajedrez?	Aimerais-tu jouer aux échecs ?	Möchtest du Schach spielen?	هل ترغب في لعب الشطرنج؟
Bu akşam film izleyeceğiz	Vamos a ver una película esta noche	Nous allons regarder un film ce soir	Wir schauen heute Abend einen Film	سنشاهد فيلمًا هذا المساء
Hayvanların fotoğraflarını çekmekten hoşlanırım	Me gusta hacer fotos de animales	J’aime prendre des photos d’animaux	Ich fotografiere gerne Tiere	أستمتع بالتقاط صور للحيوانات
Boş zamanlarında ne yapmayı seversin?	¿Qué te gusta hacer en tu tiempo libre?	Qu’aimes-tu faire pendant ton temps libre ?	Was machst du gern in deiner Freizeit?	ماذا تحب أن تفعل في وقت فراغك؟
Sınav için endişeliyim	Me preocupa el examen	Je m’inquiète pour l’examen	Ich mache mir Sorgen wegen der Prüfung	أنا قلق بشأن الامتحان
Bugün üzgün görünüyor	Hoy parece triste	Elle a l’air triste aujourd’hui	Sie sieht heute traurig aus	تبدو حزينة اليوم
Seninle konuştuktan sonra daha iyi hissettim	Me sentí mejor después de hablar contigo	Je me suis senti mieux après t’avoir parlé	Nachdem ich mit dir gesprochen hatte, ging es mir besser	شعرت بتحسن بعد الحديث معك
Bu akşam dışarı çıkamayacak kadar yorgunum	Estoy demasiado cansado para salir esta noche	Je suis trop fatigué pour sortir ce soir	Ich bin zu müde, um heute Abend auszugehen	أنا متعب لدرجة أنني لا أستطيع الخروج هذا المساء
Seni ne güldürdü?	¿Qué te hizo reír?	Qu’est-ce qui t’a fait rire ?	Was hat dich zum Lachen gebracht?	ما الذي أضحكك؟
Gezi için heyecanlı	Está ilusionado con el viaje	Il a hâte de partir en voyage	Er freut sich auf die Reise	هو متحمّس للرحلة
İngilizce konuşurken gerilirim	Me pongo nervioso cuando hablo inglés	Je deviens nerveux quand je parle anglais	Ich werde nervös, wenn ich Englisch spreche	أشعر بالتوتر عندما أتحدث بالإنجليزية
Onu orada görünce şaşırdım	Me sorprendió verla allí	J’ai été surpris de la voir là	Ich war überrascht, sie dort zu sehen	تفاجأت برؤيتها هناك
Korkmana gerek yok	No tienes por qué tener miedo	Tu n’as pas besoin d’avoir peur	Du brauchst keine Angst zu haben	لا داعي للخوف
Kızgındım ama şimdi daha sakinim	Estaba enfadado, pero ahora estoy más tranquilo	J’étais en colère, mais je suis plus calme maintenant	Ich war wütend, aber jetzt bin ich ruhiger	كنت غاضبًا، لكنني الآن أهدأ
Haberi duyduğunda nasıl hissettin?	¿Cómo te sentiste al enterarte de la noticia?	Comment t’es-tu senti en apprenant la nouvelle ?	Wie hast du dich gefühlt, als du die Nachricht gehört hast?	كيف شعرت عندما سمعت الخبر؟
İlk kelimeler	Primeras palabras	Premiers mots	Erste Wörter	الكلمات الأولى
Selamlaş ve kendini tanıt.	Saluda y preséntate.	Apprends à saluer et à te présenter.	Begrüße andere und stelle dich vor.	ألقِ التحية وعرّف بنفسك.
Bir kahve, lütfen	Un café, por favor	Un café, s’il vous plaît	Einen Kaffee, bitte	قهوة، من فضلك
Yiyecek ve içecek sipariş et.	Pide comida y bebida.	Commande à manger et à boire.	Bestelle Essen und Getränke.	تعلّم طلب الطعام والشراب.
Şehirde	En la ciudad	En ville	In der Stadt	في المدينة
Adres sor ve yönleri öğren.	Pregunta cómo llegar y aprende a dar indicaciones.	Demande ton chemin et apprends à donner des indications.	Frag nach dem Weg und lerne Richtungsangaben.	اسأل عن الطريق وتعلّم الاتجاهات.
Günlük hayat	La vida diaria	La vie quotidienne	Der Alltag	الحياة اليومية
Günlük alışkanlıklarını anlat.	Habla de tus hábitos diarios.	Parle de tes habitudes quotidiennes.	Beschreibe deinen Alltag.	تحدّث عن عاداتك اليومية.
Sayılar	Los números	Les nombres	Die Zahlen	الأعداد
Birden ona kadar say.	Cuenta del uno al diez.	Compte de un à dix.	Zähle von eins bis zehn.	عُدّ من واحد إلى عشرة.
Renkler	Los colores	Les couleurs	Die Farben	الألوان
Eşyaları renkleriyle tarif et.	Describe objetos por su color.	Décris des objets par leur couleur.	Beschreibe Gegenstände anhand ihrer Farbe.	صِف الأشياء بألوانها.
Ailem	Mi familia	Ma famille	Meine Familie	عائلتي
Aile üyelerini tanıt.	Presenta a los miembros de tu familia.	Présente les membres de ta famille.	Stelle deine Familienmitglieder vor.	عرّف بأفراد عائلتك.
Hayvanlar	Los animales	Les animaux	Die Tiere	الحيوانات
Evcil hayvanları ve başka hayvanları tanı.	Aprende a nombrar mascotas y otros animales.	Apprends à nommer les animaux de compagnie et d’autres animaux.	Lerne die Namen von Haustieren und anderen Tieren.	تعرّف على الحيوانات الأليفة وغيرها.
Evde	En casa	À la maison	Zu Hause	في المنزل
Odaları ve evdeki eşyaları adlandır.	Nombra las habitaciones y los objetos de la casa.	Nomme les pièces et les objets de la maison.	Benenne Zimmer und Gegenstände im Haushalt.	تعلّم أسماء الغرف والأغراض المنزلية.
Okulda	En la escuela	À l’école	In der Schule	في المدرسة
Sınıfta kullanılan kelimeleri öğren.	Aprende palabras que se usan en clase.	Apprends le vocabulaire de la classe.	Lerne Wörter für den Unterricht.	تعلّم الكلمات المستخدمة في الصف.
Haftanın günleri	Días de la semana	Jours de la semaine	Wochentage	أيام الأسبوع
Hangi gün olduğunu söyle.	Di qué día es.	Dis quel jour on est.	Sag, welcher Tag heute ist.	اذكر أي يوم من الأسبوع هو.
Saat kaç?	¿Qué hora es?	Quelle heure est-il ?	Wie spät ist es?	كم الساعة؟
Saati sor ve söyle.	Pregunta y di la hora.	Demande et donne l’heure.	Frag nach der Uhrzeit und sag, wie spät es ist.	اسأل عن الوقت وأخبر الآخرين به.
Hava durumu	El tiempo	La météo	Das Wetter	الطقس
Havanın nasıl olduğunu anlat.	Describe el tiempo que hace.	Décris le temps qu’il fait.	Beschreibe das Wetter.	صِف حالة الطقس.
Alışveriş	De compras	Faire des achats	Einkaufen	التسوّق
Fiyat sor ve istediğin eşyayı söyle.	Pregunta el precio y di qué quieres comprar.	Demande le prix et dis ce que tu veux acheter.	Frag nach dem Preis und sag, was du kaufen möchtest.	اسأل عن السعر وقل ما تريد شراءه.
Hobiler	Aficiones	Les loisirs	Hobbys	الهوايات
Neleri yapmayı sevdiğini söyle.	Cuenta qué te gusta hacer.	Dis ce que tu aimes faire.	Sag, was du gern machst.	تحدّث عما تحب فعله.
Duygular	Las emociones	Les émotions	Gefühle	المشاعر
Nasıl hissettiğini ifade et.	Expresa cómo te sientes.	Exprime ce que tu ressens.	Sag, wie du dich fühlst.	عبّر عن شعورك.
İlk adımlar	Primeros pasos	Premiers pas	Erste Schritte	الخطوات الأولى
Günlük İngilizceye başla.	Empieza a usar el inglés cotidiano.	Fais tes premiers pas en anglais de tous les jours.	Beginne mit Englisch für den Alltag.	ابدأ بتعلّم الإنجليزية اليومية.
Başlangıç	Principiante	Débutant	Grundlagen	المبتدئ
Kelimelerle tanış	Descubre palabras	Découvre des mots	Erste Vokabeln	تعرّف على الكلمات
Sayıları, renkleri, aileyi ve hayvanları öğren.	Aprende los números, los colores, la familia y los animales.	Apprends les nombres, les couleurs, la famille et les animaux.	Lerne Zahlen, Farben, Familienmitglieder und Tiere kennen.	تعلّم الأعداد والألوان وأسماء أفراد الأسرة والحيوانات.
Temel kelimeler	Vocabulario básico	Vocabulaire de base	Grundwortschatz	المفردات الأساسية
Ev, okul ve zaman	Casa, escuela y tiempo	Maison, école et temps	Haus, Schule und Zeit	المنزل والمدرسة والوقت
Çevreni anlat ve zamanı söyle.	Describe tu entorno y di la hora.	Décris ton environnement et donne l’heure.	Beschreibe deine Umgebung und nenne die Uhrzeit.	صِف ما حولك وأخبر الآخرين بالوقت.
Cümle kurma	Formación de frases	Construction de phrases	Sätze bilden	تركيب الجمل
Günlük konuşmalar	Conversaciones cotidianas	Conversations du quotidien	Alltagsgespräche	محادثات يومية
Hava, alışveriş, hobiler ve duygular hakkında konuş.	Habla del tiempo, las compras, tus aficiones y tus emociones.	Parle de la météo, des achats, de tes loisirs et de tes émotions.	Sprich über Wetter, Einkaufen, Hobbys und Gefühle.	تحدّث عن الطقس والتسوّق والهوايات والمشاعر.
Günlük konuşma	Conversación cotidiana	Conversation courante	Alltagssprache	المحادثة اليومية
{text} İngilizcede nasıl söylenir?	¿Cómo se dice «{text}» en inglés?	Comment dit-on « {text} » en anglais ?	Wie sagt man „{text}“ auf Englisch?	كيف تقول «{text}» بالإنجليزية؟
Merhaba	Hola	Bonjour	Hallo	مرحبًا
{text} ne demek?	¿Qué significa «{text}»?	Que veut dire « {text} » ?	Was bedeutet „{text}“?	ماذا تعني «{text}»؟
Teşekkür ederim	Gracias	Merci	Danke	شكرًا لك
{text} cümlesini İngilizce yaz.	Escribe «{text}» en inglés.	Écris « {text} » en anglais.	Schreib den Satz „{text}“ auf Englisch.	اكتب جملة «{text}» بالإنجليزية.
Benim adım Ada.	Me llamo Ada.	Je m’appelle Ada.	Ich heiße Ada.	اسمي آدا.
Su	Agua	Eau	Wasser	ماء
Süt	Leche	Lait	Milch	حليب
Bir çay, lütfen.	Un té, por favor.	Un thé, s’il vous plaît.	Einen Tee, bitte.	شاي، من فضلك.
{text} kelimesini İngilizce yaz.	Escribe «{text}» en inglés.	Écris « {text} » en anglais.	Schreib „{text}“ auf Englisch.	اكتب كلمة «{text}» بالإنجليزية.
İstasyon nerede?	¿Dónde está la estación?	Où se trouve la gare ?	Wo ist der Bahnhof?	أين المحطة؟
Otobüs ne zaman?	¿Cuándo sale el autobús?	Quand part le bus ?	Wann fährt der Bus?	متى تغادر الحافلة؟
Bilet ne kadar?	¿Cuánto cuesta el billete?	Combien coûte le billet ?	Wie viel kostet die Fahrkarte?	كم سعر التذكرة؟
Sola dön.	Gira a la izquierda.	Tourne à gauche.	Bieg nach links ab.	انعطف يسارًا.
Yön olarak {text} kelimesini İngilizce yaz.	Escribe la dirección «{text}» en inglés.	Écris la direction « {text} » en anglais.	Schreib die Richtung „{text}“ auf Englisch.	اكتب اتجاه «{text}» بالإنجليزية.
sağ	derecha	droite	rechts	يمين
Her gün okurum.	Leo todos los días.	Je lis tous les jours.	Ich lese jeden Tag.	أقرأ كل يوم.
Her gün yürürüm.	Camino todos los días.	Je marche tous les jours.	Ich gehe jeden Tag zu Fuß.	أمشي كل يوم.
Her sabah çalışırım.	Trabajo cada mañana.	Je travaille chaque matin.	Ich arbeite jeden Morgen.	أعمل كل صباح.
Erken kalkarım.	Me levanto temprano.	Je me lève tôt.	Ich stehe früh auf.	أستيقظ مبكرًا.
Geç yatarım.	Me acuesto tarde.	Je me couche tard.	Ich gehe spät ins Bett.	أنام متأخرًا.
Erken giderim.	Me voy temprano.	Je pars tôt.	Ich gehe früh los.	أغادر مبكرًا.
Bugün	Hoy	Aujourd’hui	Heute	اليوم
{text} hangi sayıdır?	¿Qué número es «{text}»?	Quel nombre désigne « {text} » ?	Welche Zahl ist „{text}“?	أي عدد هو «{text}»؟
{text}yi İngilizce yaz.	Escribe «{text}» en inglés.	Écris « {text} » en anglais.	Schreib „{text}“ auf Englisch.	اكتب «{text}» بالإنجليزية.
Yedi	Siete	Sept	Sieben	سبعة
Hangi kelime {text} demektir?	¿Qué palabra significa «{text}»?	Quel mot signifie « {text} » ?	Welches Wort bedeutet „{text}“?	أي كلمة تعني «{text}»؟
beş	cinco	cinq	fünf	خمسة
{text} hangi renktir?	¿De qué color se trata en «{text}»?	Quelle est la couleur « {text} » ?	Welche Farbe ist „{text}“?	أي لون تعني كلمة «{text}»؟
Sarı	Amarillo	Jaune	Gelb	أصفر
Yeşil	Verde	Vert	Grün	أخضر
Mavi	Azul	Bleu	Blau	أزرق
Yeşil bir çanta	Un bolso verde	Un sac vert	Eine grüne Tasche	حقيبة خضراء
Kırmızı bir çanta	Un bolso rojo	Un sac rouge	Eine rote Tasche	حقيبة حمراء
Kırmızı bir şapka	Un sombrero rojo	Un chapeau rouge	Ein roter Hut	قبعة حمراء
Erkek kardeş	Hermano	Frère	Bruder	أخ
Kız kardeş	Hermana	Sœur	Schwester	أخت
Teyze	Tía	Tante	Tante	خالة
Babam	Mi padre	Mon père	Mein Vater	أبي
Aile	Familia	Famille	Familie	عائلة
Bu benim erkek kardeşim.	Este es mi hermano.	C’est mon frère.	Das ist mein Bruder.	هذا أخي.
Bu benim kuzenim.	Este es mi primo.	C’est mon cousin.	Das ist mein Cousin.	هذا ابن عمي.
Bu benim babam.	Este es mi padre.	C’est mon père.	Das ist mein Vater.	هذا أبي.
{text} hangi hayvandır?	¿Qué animal es «{text}»?	Quel animal désigne « {text} » ?	Welches Tier ist „{text}“?	أي حيوان تعني كلمة «{text}»؟
Kedi	Gato	Chat	Katze	قطة
Kuş	Pájaro	Oiseau	Vogel	طائر
Tavşan	Conejo	Lapin	Kaninchen	أرنب
Köpek	Perro	Chien	Hund	كلب
Kedi küçük.	El gato es pequeño.	Le chat est petit.	Die Katze ist klein.	القطة صغيرة.
Köpek küçük.	El perro es pequeño.	Le chien est petit.	Der Hund ist klein.	الكلب صغير.
Kedi büyük.	El gato es grande.	Le chat est grand.	Die Katze ist groß.	القطة كبيرة.
kuş	pájaro	oiseau	Vogel	طائر
Banyo	Baño	Salle de bain	Badezimmer	حمّام
Mutfak	Cocina	Cuisine	Küche	مطبخ
Yatak odası	Dormitorio	Chambre	Schlafzimmer	غرفة نوم
Kapı	Puerta	Porte	Tür	باب
Pencere açık.	La ventana está abierta.	La fenêtre est ouverte.	Das Fenster ist offen.	النافذة مفتوحة.
Kapı açık.	La puerta está abierta.	La porte est ouverte.	Die Tür ist offen.	الباب مفتوح.
Pencere kapalı.	La ventana está cerrada.	La fenêtre est fermée.	Das Fenster ist geschlossen.	النافذة مغلقة.
Sandalye	Silla	Chaise	Stuhl	كرسي
Öğrenci	Estudiante	Élève	Schüler	طالب
Arkadaş	Amigo	Ami	Freund	صديق
Öğretmen	Profesor	Professeur	Lehrer	معلّم
Kitap	Libro	Livre	Buch	كتاب
Kitabını aç.	Abre tu libro.	Ouvre ton livre.	Schlag dein Buch auf.	افتح كتابك.
Kalemini al.	Coge tu lápiz.	Prends ton crayon.	Nimm deinen Stift.	خذ قلمك.
Kitabını kapat.	Cierra tu libro.	Ferme ton livre.	Mach dein Buch zu.	أغلق كتابك.
kurşun kalem	lápiz	crayon	Bleistift	قلم رصاص
{text} hangi gündür?	¿Qué día es «{text}»?	Quel jour désigne « {text} » ?	Welcher Wochentag ist „{text}“?	أي يوم تعني كلمة «{text}»؟
Pazartesi	Lunes	Lundi	Montag	الاثنين
Pazar	Domingo	Dimanche	Sonntag	الأحد
Salı	Martes	Mardi	Dienstag	الثلاثاء
{text} gününü İngilizce yaz.	Escribe el día «{text}» en inglés.	Écris le jour « {text} » en anglais.	Schreib den Wochentag „{text}“ auf Englisch.	اكتب اسم يوم «{text}» بالإنجليزية.
Cuma	Viernes	Vendredi	Freitag	الجمعة
Yarın çarşamba.	Mañana es miércoles.	Demain, c’est mercredi.	Morgen ist Mittwoch.	غدًا الأربعاء.
Bugün perşembe.	Hoy es jueves.	Aujourd’hui, c’est jeudi.	Heute ist Donnerstag.	اليوم الخميس.
Bugün çarşamba.	Hoy es miércoles.	Aujourd’hui, c’est mercredi.	Heute ist Mittwoch.	اليوم الأربعاء.
pazar günü	domingo	dimanche	Sonntag	الأحد
Hangi gün?	¿Qué día?	Quel jour ?	Welcher Tag?	أي يوم؟
Ne kadar sürer?	¿Cuánto tarda?	Combien de temps ça dure ?	Wie lange dauert es?	كم يستغرق من الوقت؟
{text} saat kaç demektir?	¿Qué hora indica «{text}»?	Quelle heure indique « {text} » ?	Welche Uhrzeit bezeichnet „{text}“?	إلى أي وقت تشير عبارة «{text}»؟
Gece	Noche	Nuit	Nacht	ليل
Saat altıda	A las seis	À six heures	Um sechs Uhr	في الساعة السادسة
Hava rüzgârlı.	Hace viento.	Il y a du vent.	Es ist windig.	الجو عاصف.
Hava yağmurlu.	Está lluvioso.	Le temps est pluvieux.	Es ist regnerisch.	الجو ممطر.
Hava güneşli.	Hace sol.	Il y a du soleil.	Es ist sonnig.	الجو مشمس.
Hava için {text} kelimesini İngilizce yaz.	Escribe «{text}» en inglés, hablando del tiempo.	Écris « {text} » en anglais, pour parler de la météo.	Schreib „{text}“ auf Englisch, bezogen auf das Wetter.	اكتب «{text}» بالإنجليزية لوصف الطقس.
soğuk	frío	froid	kalt	بارد
Yağmur yağıyor.	Está lloviendo.	Il pleut.	Es regnet.	المطر يهطل.
Kar yağıyor.	Está nevando.	Il neige.	Es schneit.	الثلج يتساقط.
Hava sıcak.	Hace calor.	Il fait chaud.	Es ist warm.	الجو حار.
Rüzgârlı	Ventoso	Venteux	Windig	كثير الرياح
Bu ne kadar?	¿Cuánto cuesta esto?	Combien ça coûte ?	Wie viel kostet das?	كم سعر هذا؟
Bu ne renk?	¿De qué color es esto?	De quelle couleur est-ce ?	Welche Farbe hat das?	ما لون هذا؟
Bu nerede?	¿Dónde está esto?	Où est-ce ?	Wo ist das?	أين هذا؟
Bir gömlek istiyorum.	Quiero una camisa.	Je veux une chemise.	Ich möchte ein Hemd.	أريد قميصًا.
Ucuz	Barato	Bon marché	Günstig	رخيص
Bu ayakkabılar ucuz.	Estos zapatos son baratos.	Ces chaussures sont bon marché.	Diese Schuhe sind günstig.	هذه الأحذية رخيصة.
Bu ayakkabılar pahalı.	Estos zapatos son caros.	Ces chaussures sont chères.	Diese Schuhe sind teuer.	هذه الأحذية غالية.
Bu çanta pahalı.	Este bolso es caro.	Ce sac est cher.	Diese Tasche ist teuer.	هذه الحقيبة غالية.
Koşmayı severim.	Me gusta correr.	J’aime courir.	Ich laufe gern.	أحب الركض.
Yüzmeyi severim.	Me gusta nadar.	J’aime nager.	Ich schwimme gern.	أحب السباحة.
Dans etmeyi severim.	Me gusta bailar.	J’aime danser.	Ich tanze gern.	أحب الرقص.
Müzik	Música	Musique	Musik	موسيقى
Kitap okumayı severim.	Me gusta leer.	J’aime lire.	Ich lese gern.	أحب القراءة.
Futbol oynarım.	Juego al fútbol.	Je joue au football.	Ich spiele Fußball.	ألعب كرة القدم.
Futbol izlerim.	Veo fútbol.	Je regarde le football.	Ich schaue Fußball.	أشاهد كرة القدم.
Basketbol oynarım.	Juego al baloncesto.	Je joue au basket.	Ich spiele Basketball.	ألعب كرة السلة.
Yorgunum.	Estoy cansado.	Je suis fatigué.	Ich bin müde.	أنا متعب.
Üzgünüm.	Estoy triste.	Je suis triste.	Ich bin traurig.	أنا حزين.
Mutluyum.	Estoy feliz.	Je suis heureux.	Ich bin glücklich.	أنا سعيد.
Yorgun	Cansado	Fatigué	Müde	متعب
İyi misin?	¿Estás bien?	Ça va ?	Geht es dir gut?	هل أنت بخير؟
Hazır mısın?	¿Estás listo?	Es-tu prêt ?	Bist du bereit?	هل أنت مستعد؟
Aç mısın?	¿Tienes hambre?	As-tu faim ?	Hast du Hunger?	هل أنت جائع؟
Heyecanlıyım.	Estoy emocionado.	J’ai hâte.	Ich bin aufgeregt.	أنا متحمّس.`;

export const courseLocales = { es: {}, fr: {}, de: {}, ar: {}, ug: uyghurCourse };
for (const row of fragments.split('\n')) {
  const [source, spanish, french, german, arabic] = row.split('\t');
  courseLocales.es[source] = spanish;
  courseLocales.fr[source] = french;
  courseLocales.de[source] = german;
  courseLocales.ar[source] = arabic;
}
