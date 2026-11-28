// English practice set in everyday Muslim life, indexed by the existing lesson order.
const contexts = [
  ['Peace be with you', 'Selamünaleyküm', 'İyi geceler', 'Sonra görüşürüz'],
  ['Some dates, please', 'Biraz hurma, lütfen', 'Bir bardak çay, lütfen', 'Biraz ekmek, lütfen'],
  ['The mosque is across from the park', 'Cami parkın karşısında', 'Cami parkın yanında', 'Park okulun karşısında'],
  ['I pray before breakfast', 'Kahvaltıdan önce namaz kılarım', 'Kahvaltıdan sonra namaz kılarım', 'Kahvaltıdan önce okurum'],
  ['There are five dates on the plate', 'Tabakta beş hurma var', 'Tabakta üç hurma var', 'Masada beş elma var'],
  ['My prayer mat is blue and white', 'Seccadem mavi ve beyaz', 'Seccadem yeşil ve beyaz', 'Çantam mavi ve beyaz'],
  ['I break my fast with my family', 'Orucumu ailemle açarım', 'Ailemle yürüyüşe çıkarım', 'Akşam yemeğini yalnız yerim'],
  ['We put out water for the cats near the mosque', 'Caminin yakınındaki kediler için su koyarız', 'Parktaki kuşlar için yem koyarız', 'Caminin yakınındaki köpekler için su koyarız'],
  ['The prayer mat is next to the window', 'Seccade pencerenin yanında', 'Seccade kapının arkasında', 'Kitap pencerenin yanında'],
  ['Our teacher wrote Ramadan on the board', 'Öğretmenimiz tahtaya Ramazan yazdı', 'Öğretmenimiz tahtayı sildi', 'Öğretmenimiz kitaba adını yazdı'],
  ['We go to the mosque on Fridays', 'Cuma günleri camiye gideriz', 'Pazar günleri camiye gideriz', 'Cuma günleri kütüphaneye gideriz'],
  ['We break our fast at sunset', 'Güneş batınca orucumuzu açarız', 'Öğle vakti orucumuzu açarız', 'Güneş doğunca eve gideriz'],
  ['Take an umbrella on your way to the mosque', 'Camiye giderken şemsiye al', 'Camiye giderken su al', 'Eve dönerken şemsiyeyi bırak'],
  ['How much is this prayer mat?', 'Bu seccade ne kadar?', 'Bu seccade ne renk?', 'Bu kitap ne kadar?'],
  ['I enjoy making cards for Eid', 'Bayram için tebrik kartı yapmayı severim', 'Bayram için kek yapmayı severim', 'Hafta sonu resim çizmeyi severim'],
  ['I felt happy when my friend wished me a joyful Eid', 'Arkadaşım bayramımı kutlayınca mutlu oldum', 'Arkadaşım gidince üzüldüm', 'Arkadaşım telefon edince şaşırdım'],
];

export const islamicContextQuestions = contexts.map(([english, answer, first, second], index) => {
  const choices = [first, second];
  choices.splice(index % 3, 0, answer);
  return { prompt: `“${english}” ne demek?`, choices, answer, audio: english };
});

export const islamicUnitDescriptions = [
  'Günlük İngilizceye selamlaşma ve camiye yol tarifi gibi konularla başla.',
  'Sayıları, renkleri, aileyi ve hayvanları Müslümanların günlük yaşamından örneklerle öğren.',
  'Evini ve okulunu anlat, zamanı iftar ve cuma buluşmaları gibi örneklerle söyle.',
  'Hava, alışveriş, hobiler ve duygular üzerine konuşurken bayramdan ve günlük hayattan örnekler kullan.',
];

// Turkish source, then the English clue, Spanish, French, German, and Arabic.
const translations = `Selamünaleyküm	A greeting that wishes another person peace	La paz sea contigo	Que la paix soit avec toi	Friede sei mit dir	السلام عليكم
İyi geceler	A farewell before bed	Buenas noches	Bonne nuit	Gute Nacht	تصبح على خير
Sonra görüşürüz	A farewell that suggests meeting again	Hasta luego	À plus tard	Bis später	أراك لاحقًا
Biraz hurma, lütfen	Politely asking for the sweet fruit of a palm tree	Unos dátiles, por favor	Des dattes, s’il vous plaît	Ein paar Datteln, bitte	بعض التمر، من فضلك
Bir bardak çay, lütfen	Politely asking for a cup of tea	Un vaso de té, por favor	Un verre de thé, s’il vous plaît	Ein Glas Tee, bitte	كوب من الشاي، من فضلك
Biraz ekmek, lütfen	Politely asking for some bread	Un poco de pan, por favor	Du pain, s’il vous plaît	Etwas Brot, bitte	بعض الخبز، من فضلك
Cami parkın karşısında	The place of worship is on the other side, facing the park	La mezquita está enfrente del parque	La mosquée est en face du parc	Die Moschee ist gegenüber dem Park	المسجد مقابل الحديقة
Cami parkın yanında	The place of worship is right beside the park	La mezquita está al lado del parque	La mosquée est à côté du parc	Die Moschee ist neben dem Park	المسجد بجانب الحديقة
Park okulun karşısında	The park is on the other side, facing the school	El parque está enfrente de la escuela	Le parc est en face de l’école	Der Park ist gegenüber der Schule	الحديقة مقابل المدرسة
Kahvaltıdan önce namaz kılarım	I say my prayers earlier than my first meal of the day	Rezo antes de desayunar	Je fais ma prière avant le petit-déjeuner	Ich bete vor dem Frühstück	أصلّي قبل فطور الصباح
Kahvaltıdan sonra namaz kılarım	I say my prayers once I have eaten my morning meal	Rezo después de desayunar	Je fais ma prière après le petit-déjeuner	Ich bete nach dem Frühstück	أصلّي بعد فطور الصباح
Kahvaltıdan önce okurum	I read earlier than my first meal of the day	Leo antes de desayunar	Je lis avant le petit-déjeuner	Ich lese vor dem Frühstück	أقرأ قبل فطور الصباح
Tabakta beş hurma var	A dish holds 5 pieces of fruit from a date palm	Hay cinco dátiles en el plato	Il y a cinq dattes dans l’assiette	Auf dem Teller liegen fünf Datteln	على الطبق خمس تمرات
Tabakta üç hurma var	A dish holds 3 pieces of fruit from a date palm	Hay tres dátiles en el plato	Il y a trois dattes dans l’assiette	Auf dem Teller liegen drei Datteln	على الطبق ثلاث تمرات
Masada beş elma var	There are 5 apples on the table	Hay cinco manzanas en la mesa	Il y a cinq pommes sur la table	Auf dem Tisch liegen fünf Äpfel	على الطاولة خمس تفاحات
Seccadem mavi ve beyaz	The small rug I pray on has the colours of a clear sky and snow	Mi alfombra de oración es azul y blanca	Mon tapis de prière est bleu et blanc	Mein Gebetsteppich ist blau und weiß	سجادة صلاتي زرقاء وبيضاء
Seccadem yeşil ve beyaz	The small rug I pray on has the colours of grass and snow	Mi alfombra de oración es verde y blanca	Mon tapis de prière est vert et blanc	Mein Gebetsteppich ist grün und weiß	سجادة صلاتي خضراء وبيضاء
Çantam mavi ve beyaz	The bag I carry has the colours of a clear sky and snow	Mi bolso es azul y blanco	Mon sac est bleu et blanc	Meine Tasche ist blau und weiß	حقيبتي زرقاء وبيضاء
Orucumu ailemle açarım	I share the meal that ends my fast with my relatives	Rompo el ayuno con mi familia	Je romps le jeûne avec ma famille	Ich breche das Fasten mit meiner Familie	أفطر مع عائلتي
Ailemle yürüyüşe çıkarım	I go for a walk with my relatives	Salgo a caminar con mi familia	Je me promène avec ma famille	Ich gehe mit meiner Familie spazieren	أتمشّى مع عائلتي
Akşam yemeğini yalnız yerim	I have my evening meal by myself	Ceno a solas	Je dîne seul	Ich esse allein zu Abend	أتناول العشاء وحدي
Caminin yakınındaki kediler için su koyarız	We leave something to drink for the felines by the place of worship	Dejamos agua para los gatos que están cerca de la mezquita	Nous laissons de l’eau aux chats près de la mosquée	Wir stellen Wasser für die Katzen in der Nähe der Moschee hin	نضع الماء للقطط القريبة من المسجد
Parktaki kuşlar için yem koyarız	We leave food for birds in the park	Dejamos comida para los pájaros del parque	Nous laissons des graines aux oiseaux du parc	Wir legen Futter für die Vögel im Park aus	نضع الطعام للطيور في الحديقة
Caminin yakınındaki köpekler için su koyarız	We leave something to drink for the dogs by the place of worship	Dejamos agua para los perros que están cerca de la mezquita	Nous laissons de l’eau aux chiens près de la mosquée	Wir stellen Wasser für die Hunde in der Nähe der Moschee hin	نضع الماء للكلاب القريبة من المسجد
Seccade pencerenin yanında	The small rug used for praying is beside the window	La alfombra de oración está junto a la ventana	Le tapis de prière est à côté de la fenêtre	Der Gebetsteppich liegt neben dem Fenster	سجادة الصلاة بجانب النافذة
Seccade kapının arkasında	The small rug used for praying is behind the door	La alfombra de oración está detrás de la puerta	Le tapis de prière est derrière la porte	Der Gebetsteppich liegt hinter der Tür	سجادة الصلاة خلف الباب
Kitap pencerenin yanında	A book is beside the window	El libro está junto a la ventana	Le livre est à côté de la fenêtre	Das Buch liegt neben dem Fenster	الكتاب بجانب النافذة
Öğretmenimiz tahtaya Ramazan yazdı	Our instructor put the name of the fasting month on the classroom board	Nuestro profesor escribió Ramadán en la pizarra	Notre professeur a écrit « Ramadan » au tableau	Unser Lehrer schrieb „Ramadan“ an die Tafel	كتب معلّمنا كلمة رمضان على السبّورة
Öğretmenimiz tahtayı sildi	Our instructor erased the writing	Nuestro profesor borró la pizarra	Notre professeur a effacé le tableau	Unser Lehrer wischte die Tafel ab	مسح معلّمنا السبّورة
Öğretmenimiz kitaba adını yazdı	Our instructor put their own name in the book	Nuestro profesor escribió su nombre en el libro	Notre professeur a écrit son nom dans le livre	Unser Lehrer schrieb seinen Namen ins Buch	كتب معلّمنا اسمه في الكتاب
Cuma günleri camiye gideriz	We visit the place of worship on the day before Saturday	Vamos a la mezquita los viernes	Nous allons à la mosquée le vendredi	Wir gehen freitags in die Moschee	نذهب إلى المسجد أيام الجمعة
Pazar günleri camiye gideriz	We visit the place of worship on the day after Saturday	Vamos a la mezquita los domingos	Nous allons à la mosquée le dimanche	Wir gehen sonntags in die Moschee	نذهب إلى المسجد أيام الأحد
Cuma günleri kütüphaneye gideriz	We go to the library on the day before Saturday	Vamos a la biblioteca los viernes	Nous allons à la bibliothèque le vendredi	Wir gehen freitags in die Bibliothek	نذهب إلى المكتبة أيام الجمعة
Güneş batınca orucumuzu açarız	We end our fast when the sun goes down	Rompemos el ayuno cuando se pone el sol	Nous rompons le jeûne au coucher du soleil	Wir brechen das Fasten, wenn die Sonne untergeht	نفطر عند غروب الشمس
Öğle vakti orucumuzu açarız	We end our fast at midday	Rompemos el ayuno al mediodía	Nous rompons le jeûne à midi	Wir brechen das Fasten um die Mittagszeit	نفطر عند الظهر
Güneş doğunca eve gideriz	We go home when the sun comes up	Volvemos a casa al salir el sol	Nous rentrons à la maison au lever du soleil	Wir gehen bei Sonnenaufgang nach Hause	نعود إلى المنزل عند شروق الشمس
Camiye giderken şemsiye al	Bring something to keep the rain off when going to the place of worship	Lleva un paraguas al ir a la mezquita	Prends un parapluie en allant à la mosquée	Nimm auf dem Weg zur Moschee einen Regenschirm mit	خذ مظلة في طريقك إلى المسجد
Camiye giderken su al	Bring water when going to the place of worship	Lleva agua al ir a la mezquita	Prends de l’eau en allant à la mosquée	Nimm auf dem Weg zur Moschee Wasser mit	خذ ماءً في طريقك إلى المسجد
Eve dönerken şemsiyeyi bırak	Leave the umbrella behind when heading home	Deja el paraguas cuando vuelvas a casa	Laisse le parapluie en rentrant à la maison	Lass den Regenschirm zurück, wenn du nach Hause gehst	اترك المظلة وأنت عائد إلى المنزل
Bu seccade ne kadar?	Asking the price of the small rug used for praying	¿Cuánto cuesta esta alfombra de oración?	Combien coûte ce tapis de prière ?	Wie viel kostet dieser Gebetsteppich?	كم سعر سجادة الصلاة هذه؟
Bu seccade ne renk?	Asking the colour of the small rug used for praying	¿De qué color es esta alfombra de oración?	De quelle couleur est ce tapis de prière ?	Welche Farbe hat dieser Gebetsteppich?	ما لون سجادة الصلاة هذه؟
Bu kitap ne kadar?	Asking the price of a book	¿Cuánto cuesta este libro?	Combien coûte ce livre ?	Wie viel kostet dieses Buch?	كم سعر هذا الكتاب؟
Bayram için tebrik kartı yapmayı severim	I like crafting greetings on paper for the Muslim holiday	Me gusta hacer tarjetas para el Eid	J’aime fabriquer des cartes pour l’Aïd	Ich bastle gern Grußkarten zum Eid	أحب صنع بطاقات التهنئة للعيد
Bayram için kek yapmayı severim	I like baking a cake for the Muslim holiday	Me gusta hacer pasteles para el Eid	J’aime faire des gâteaux pour l’Aïd	Ich backe gern Kuchen zum Eid	أحب إعداد الكعك للعيد
Hafta sonu resim çizmeyi severim	I like drawing on Saturdays and Sundays	Me gusta dibujar los fines de semana	J’aime dessiner le week-end	Ich zeichne am Wochenende gern	أحب الرسم في عطلة نهاية الأسبوع
Arkadaşım bayramımı kutlayınca mutlu oldum	I was glad to receive a holiday greeting from a friend	Me alegré cuando mi amigo me deseó un feliz Eid	J’étais content quand mon ami m’a souhaité une bonne fête de l’Aïd	Ich freute mich, als mein Freund mir ein schönes Eid-Fest wünschte	فرحت عندما هنّأني صديقي بالعيد
Arkadaşım gidince üzüldüm	I was sad when my friend left	Me puse triste cuando mi amigo se fue	J’étais triste quand mon ami est parti	Ich war traurig, als mein Freund ging	حزنت عندما غادر صديقي
Arkadaşım telefon edince şaşırdım	I was surprised to receive a call from a friend	Me sorprendí cuando mi amigo llamó	J’ai été surpris quand mon ami m’a appelé	Ich war überrascht, als mein Freund anrief	تفاجأت عندما اتصل بي صديقي
Günlük İngilizceye selamlaşma ve camiye yol tarifi gibi konularla başla.	Start learning everyday English with greetings and directions to the mosque.	Empieza a usar el inglés cotidiano con los saludos y las indicaciones para llegar a la mezquita.	Aborde l’anglais du quotidien en apprenant à saluer et à indiquer le chemin de la mosquée.	Lerne Englisch für den Alltag mit Begrüßungen und Wegbeschreibungen zur Moschee.	ابدأ بتعلّم الإنجليزية اليومية من خلال التحية ووصف الطريق إلى المسجد.
Sayıları, renkleri, aileyi ve hayvanları Müslümanların günlük yaşamından örneklerle öğren.	Learn numbers, colours, family words, and animals with examples from everyday Muslim life.	Aprende los números, los colores y el vocabulario de la familia y los animales con ejemplos de la vida diaria musulmana.	Apprends les nombres, les couleurs et le vocabulaire de la famille et des animaux avec des exemples du quotidien musulman.	Lerne Zahlen, Farben, Familienmitglieder und Tiere anhand von Beispielen aus dem muslimischen Alltag.	تعلّم الأعداد والألوان ومفردات العائلة والحيوانات بأمثلة من الحياة اليومية للمسلمين.
Evini ve okulunu anlat, zamanı iftar ve cuma buluşmaları gibi örneklerle söyle.	Describe your home and school, and tell the time with examples such as iftar and Friday gatherings.	Describe tu casa y tu escuela, y practica cómo decir la hora con ejemplos como el iftar y los encuentros del viernes.	Décris ta maison et ton école, puis apprends à dire l’heure avec des exemples comme l’iftar et les rencontres du vendredi.	Beschreibe dein Zuhause und deine Schule und übe die Uhrzeit mit Beispielen wie dem Iftar und Treffen am Freitag.	صِف منزلك ومدرستك، وتدرّب على قول الوقت بأمثلة مثل الإفطار ولقاءات الجمعة.
Hava, alışveriş, hobiler ve duygular üzerine konuşurken bayramdan ve günlük hayattan örnekler kullan.	Talk about weather, shopping, hobbies, and feelings with examples from Eid and daily life.	Habla del tiempo, las compras, las aficiones y las emociones con ejemplos del Eid y de la vida diaria.	Parle de la météo, des achats, des loisirs et des émotions avec des exemples tirés de la vie quotidienne et de l’Aïd.	Sprich über das Wetter, Einkaufen, Hobbys und Gefühle anhand von Beispielen aus dem Alltag und vom Eid-Fest.	تحدّث عن الطقس والتسوّق والهوايات والمشاعر بأمثلة من العيد والحياة اليومية.`;

export const islamicContextLocales = { en: {}, es: {}, fr: {}, de: {}, ar: {} };
for (const row of translations.split('\n')) {
  const [source, english, spanish, french, german, arabic] = row.split('\t');
  islamicContextLocales.en[source] = english;
  islamicContextLocales.es[source] = spanish;
  islamicContextLocales.fr[source] = french;
  islamicContextLocales.de[source] = german;
  islamicContextLocales.ar[source] = arabic;
}
