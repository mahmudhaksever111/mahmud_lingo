// English target, Turkish clue, English paraphrase, Spanish, French, German, and Arabic.
const lessonWords = [
  `Mosque	Cami	a place where Muslims gather to worship	Mezquita	Mosquée	Moschee	مسجد
Prayer mat	Seccade	a small rug someone may kneel on when praying	Alfombrilla de oración	Tapis de prière	Gebetsteppich	سجادة صلاة
Prayer time	Namaz vakti	the hour set aside for worship	Hora de la oración	Heure de la prière	Gebetszeit	وقت الصلاة
Call to prayer	Ezan	the announcement that it is time to worship	Llamada a la oración	Appel à la prière	Gebetsruf	أذان
Minaret	Minare	the tall tower beside many mosques	Minarete	Minaret	Minarett	مئذنة
Courtyard	Avlu	an open area surrounded by walls or buildings	Patio	Cour intérieure	Innenhof	فناء
Entrance	Giriş	the place where you go into a building	Entrada	Entrée	Eingang	مدخل
The mosque is open.	Cami açık.	Worshippers can go inside the building now.	La mezquita está abierta.	La mosquée est ouverte.	Die Moschee ist geöffnet.	المسجد مفتوح.
I put my shoes on the shelf.	Ayakkabılarımı rafa koyarım.	I leave my footwear on a rack.	Pongo mis zapatos en el estante.	Je pose mes chaussures sur l’étagère.	Ich stelle meine Schuhe ins Regal.	أضع حذائي على الرف.
Please speak quietly.	Lütfen alçak sesle konuş.	Ask someone politely to lower their voice.	Por favor, habla en voz baja.	S’il te plaît, parle à voix basse.	Bitte sprich leise.	تحدث بصوت خافت من فضلك.
Where is the prayer room?	Namaz odası nerede?	Ask for directions to the indoor space for worship.	¿Dónde está la sala de oración?	Où est la salle de prière ?	Wo ist der Gebetsraum?	أين غرفة الصلاة؟
We visit the mosque on Fridays.	Cuma günleri camiye gideriz.	We go to the place of worship every Friday.	Vamos a la mezquita los viernes.	Nous allons à la mosquée le vendredi.	Freitags gehen wir in die Moschee.	نذهب إلى المسجد أيام الجمعة.
This is a quiet place.	Burası sessiz bir yer.	There is very little noise here.	Este es un lugar tranquilo.	C’est un endroit calme.	Hier ist es ruhig.	هذا مكان هادئ.
The door leads to the courtyard.	Kapı avluya açılıyor.	You can reach the open area by going through this doorway.	La puerta da al patio.	La porte donne sur la cour.	Die Tür führt in den Innenhof.	يؤدي الباب إلى الفناء.
The minaret is next to the entrance.	Minare girişin yanında.	The tall tower stands beside the way in.	El minarete está al lado de la entrada.	Le minaret se trouve à côté de l’entrée.	Das Minarett steht neben dem Eingang.	تقع المئذنة بجانب المدخل.`,
  `Ramadan	Ramazan	the Islamic month when many Muslims fast	Ramadán	Ramadan	Ramadan	رمضان
Fasting	Oruç	going without food and drink for a set time	Ayuno	Jeûne	Fasten	صيام
Iftar	İftar	the meal that ends the daily fast in Ramadan	Iftar	Iftar	Iftar	إفطار
Suhoor	Sahur	the meal before dawn during Ramadan	Suhur	Souhour	Suhur	سحور
Dawn	Tan vakti	the first light of a new day	Alba	Aube	Morgendämmerung	الفجر
Sunset	Güneşin batışı	the time when the sun goes below the horizon	Puesta del sol	Coucher du soleil	Sonnenuntergang	غروب الشمس
Dates	Hurma	the sweet fruit of a date palm	Dátiles	Dattes	Datteln	تمر
We share a meal at sunset.	Güneş batınca birlikte yemek yeriz.	We sit down to eat together when the sun goes down.	Comemos juntos al ponerse el sol.	Nous partageons un repas au coucher du soleil.	Bei Sonnenuntergang essen wir zusammen.	نتناول وجبة معًا عند غروب الشمس.
I get up before dawn.	Tan vaktinden önce kalkarım.	I wake while it is still dark outside.	Me levanto antes del alba.	Je me lève avant l’aube.	Ich stehe vor der Morgendämmerung auf.	أستيقظ قبل الفجر.
Would you like some dates?	Biraz hurma ister misin?	Offer someone a few pieces of sweet palm fruit.	¿Quieres unos dátiles?	Veux-tu quelques dattes ?	Möchtest du ein paar Datteln?	هل تريد بعض التمر؟
My family prepares iftar together.	Ailem iftarı birlikte hazırlar.	My relatives make the evening meal that ends the fast as a group.	Mi familia prepara el iftar junta.	Ma famille prépare l’iftar ensemble.	Meine Familie bereitet das Iftar gemeinsam vor.	تحضّر عائلتي الإفطار معًا.
The sun is going down.	Güneş batıyor.	It will soon be dark because the sun is disappearing from view.	El sol se está poniendo.	Le soleil se couche.	Die Sonne geht unter.	تغرب الشمس.
The meal is ready.	Yemek hazır.	Everything is cooked and we can eat now.	La comida está lista.	Le repas est prêt.	Das Essen ist fertig.	الوجبة جاهزة.
We invited our neighbours to iftar.	Komşularımızı iftara davet ettik.	We asked the people who live near us to join the evening meal.	Invitamos a nuestros vecinos al iftar.	Nous avons invité nos voisins à l’iftar.	Wir haben unsere Nachbarn zum Iftar eingeladen.	دعونا جيراننا إلى الإفطار.
I will set the table before sunset.	Güneş batmadan önce sofrayı kuracağım.	I plan to put out the plates and cutlery while there is still daylight.	Pondré la mesa antes de que se ponga el sol.	Je mettrai la table avant le coucher du soleil.	Ich werde vor Sonnenuntergang den Tisch decken.	سأجهز المائدة قبل غروب الشمس.`,
  `Kindness	İyilik	caring and friendly behaviour	Bondad	Bonté	Freundlichkeit	لطف
Donation	Bağış	money or goods that you give to support others	Donación	Don	Spende	تبرع
Volunteer	Gönüllü	a person who freely offers to help without pay	Persona voluntaria	Bénévole	Freiwillige Person	متطوع
Food parcel	Gıda paketi	a box or bag of groceries given to someone	Lote de alimentos	Colis alimentaire	Lebensmittelpaket	طرد غذائي
Neighbour	Komşu	a person who lives nearby	Vecino	Voisin	Nachbar	جار
Respect	Saygı	consideration for other people and their feelings	Respeto	Respect	Respekt	احترام
I share what I have.	Elimdekini paylaşırım.	I let others have some of the things I own.	Comparto lo que tengo.	Je partage ce que j’ai.	Ich teile, was ich habe.	أشارك الآخرين ما لديّ.
We help our neighbours.	Komşularımıza yardım ederiz.	We lend a hand to the people who live near us.	Ayudamos a nuestros vecinos.	Nous aidons nos voisins.	Wir helfen unseren Nachbarn.	نساعد جيراننا.
Can I carry that for you?	Onu senin için taşıyabilir miyim?	Offer to take the weight of an item someone is holding.	¿Puedo llevarte eso?	Puis-je porter ça pour toi ?	Kann ich dir das tragen?	هل يمكنني أن أحمل ذلك عنك؟
They donate blankets in winter.	Kışın battaniye bağışlarlar.	When it gets cold, they give warm bedding to others.	Donan mantas en invierno.	Ils donnent des couvertures en hiver.	Im Winter spenden sie Decken.	يتبرعون بالبطانيات في الشتاء.
She listens with respect.	Saygıyla dinler.	She pays attention without dismissing the other person.	Ella escucha con respeto.	Elle écoute avec respect.	Sie hört respektvoll zu.	تنصت باحترام.
The volunteers pack food.	Gönüllüler yiyecekleri paketler.	The people helping without pay put groceries into bags.	El voluntariado empaqueta los alimentos.	Les bénévoles emballent les aliments.	Die Freiwilligen packen Lebensmittel ein.	يعبئ المتطوعون الطعام.
He thanked us for our help.	Yardımımız için bize teşekkür etti.	He expressed gratitude because we gave him a hand.	Nos dio las gracias por nuestra ayuda.	Il nous a remerciés pour notre aide.	Er hat sich für unsere Hilfe bedankt.	شكرنا على مساعدتنا.
We collected clothes for families.	Aileler için kıyafet topladık.	We gathered shirts, coats, and other things for households to wear.	Recogimos ropa para las familias.	Nous avons collecté des vêtements pour les familles.	Wir haben Kleidung für Familien gesammelt.	جمعنا الملابس للأسر.
A small act can make someone smile.	Küçük bir davranış birini gülümsetebilir.	A little thing you do can brighten another person’s day.	Un pequeño gesto puede hacer sonreír a alguien.	Un petit geste peut faire sourire quelqu’un.	Eine kleine Geste kann jemanden zum Lächeln bringen.	قد تجعل لفتة صغيرة شخصًا يبتسم.`,
  `Community	Topluluk	a group of people connected by a place or interest	Comunidad	Communauté	Gemeinschaft	مجتمع
Muslim	Müslüman	a person who follows Islam	Musulmán	Musulman	Muslim	مسلم
Eid	Bayram	the name used in English for a Muslim festival	Eid	Eid	Eid	عيد
Guest	Misafir	someone invited to visit or stay	Invitado	Invité	Gast	ضيف
Greeting	Selamlaşma	words or gestures used when you meet someone	Saludo	Salutation	Begrüßung	تحية
Gathering	Buluşma	an occasion when people come together	Reunión	Rassemblement	Zusammenkunft	تجمّع
Community centre	Toplum merkezi	a building where local people meet for activities	Centro comunitario	Centre communautaire	Gemeindezentrum	مركز مجتمعي
We welcome guests.	Misafirleri karşılarız.	We greet visitors and make them feel at home.	Recibimos a los invitados.	Nous accueillons les invités.	Wir heißen Gäste willkommen.	نرحب بالضيوف.
Eid is a time to celebrate.	Bayram kutlama zamanıdır.	The festival is an occasion for joy.	El Eid es un momento para celebrar.	L’Eid est un moment de fête.	An Eid wird gefeiert.	العيد وقت للاحتفال.
We visited relatives during Eid.	Bayramda akrabalarımızı ziyaret ettik.	We spent part of the festival seeing members of our extended family.	Visitamos a nuestros familiares durante el Eid.	Nous avons rendu visite à nos proches pendant l’Eid.	An Eid haben wir Verwandte besucht.	زرنا أقاربنا خلال العيد.
They meet at the community centre.	Toplum merkezinde buluşurlar.	They get together in the building used for local activities.	Se reúnen en el centro comunitario.	Ils se retrouvent au centre communautaire.	Sie treffen sich im Gemeindezentrum.	يلتقون في المركز المجتمعي.
We brought food for the gathering.	Buluşmaya yiyecek getirdik.	We took something to eat to the event.	Llevamos comida a la reunión.	Nous avons apporté de la nourriture pour le rassemblement.	Wir haben Essen zu dem Treffen mitgebracht.	أحضرنا طعامًا للتجمّع.
The children made cards for Eid.	Çocuklar bayram için kart hazırladılar.	The young people made little written greetings for the festival.	Los niños hicieron tarjetas para el Eid.	Les enfants ont fabriqué des cartes pour l’Eid.	Die Kinder haben Karten für Eid gebastelt.	صنع الأطفال بطاقات للعيد.
Please make room for our guests.	Lütfen misafirlerimize yer açın.	Ask the group to leave some space for the visitors.	Por favor, hagan sitio para nuestros invitados.	S’il vous plaît, faites de la place pour nos invités.	Bitte macht Platz für unsere Gäste.	أفسحوا المجال لضيوفنا من فضلكم.
People from different countries came together.	Farklı ülkelerden insanlar bir araya geldi.	The group included people who came from several different nations.	Se reunieron personas de distintos países.	Des personnes de différents pays se sont réunies.	Menschen aus verschiedenen Ländern kamen zusammen.	اجتمع أشخاص من بلدان مختلفة.`,
].map(words => words.split('\n').map(row => row.split('\t')));

const metadata = [
  ['Camide', 'At the mosque', 'En la mezquita', 'À la mosquée', 'In der Moschee', 'في المسجد'],
  ['Cami ve namazla ilgili günlük İngilizceyi öğren.', 'Learn everyday English about mosques and prayer.', 'Aprende inglés cotidiano sobre la mezquita y la oración.', 'Apprends l’anglais du quotidien autour de la mosquée et de la prière.', 'Lerne englische Alltagswörter rund um Moschee und Gebet.', 'تعلّم كلمات إنجليزية يومية عن المسجد والصلاة.'],
  ['Ramazan günleri', 'During Ramadan', 'Durante el Ramadán', 'Pendant le Ramadan', 'Im Ramadan', 'خلال رمضان'],
  ['Oruç, sahur ve iftar hakkında İngilizce konuş.', 'Talk about fasting, suhoor and iftar in English.', 'Habla en inglés sobre el ayuno, el suhur y el iftar.', 'Parle du jeûne, du souhour et de l’iftar en anglais.', 'Sprich auf Englisch über Fasten, Suhur und Iftar.', 'تحدّث بالإنجليزية عن الصيام والسحور والإفطار.'],
  ['Yardım ve nezaket', 'Helping others', 'Ayudar a los demás', 'Aider les autres', 'Anderen helfen', 'مساعدة الآخرين'],
  ['İngilizce olarak yardım teklif et ve paylaşmaktan söz et.', 'Offer help and talk about sharing in English.', 'Ofrece ayuda y habla de compartir en inglés.', 'Propose ton aide et parle du partage en anglais.', 'Biete auf Englisch Hilfe an und sprich über das Teilen.', 'اعرض المساعدة وتحدّث عن المشاركة بالإنجليزية.'],
  ['Müslüman topluluğu', 'Muslim community', 'Comunidad musulmana', 'Communauté musulmane', 'Muslimische Gemeinschaft', 'المجتمع المسلم'],
  ['Bayram ziyaretleri, misafirler ve buluşmalar hakkında konuş.', 'Talk about Eid visits, guests and gatherings.', 'Habla de las visitas del Eid, los invitados y las reuniones.', 'Parle des visites de l’Eid, des invités et des rassemblements.', 'Sprich über Besuche an Eid, Gäste und Treffen.', 'تحدّث عن زيارات العيد والضيوف والتجمّعات.'],
  ['İslami günlük yaşam', 'Everyday Muslim life', 'Vida musulmana cotidiana', 'La vie musulmane au quotidien', 'Muslimischer Alltag', 'الحياة الإسلامية اليومية'],
  ['Cami, Ramazan ve topluluk hakkında İngilizce konuş.', 'Talk in English about mosques, Ramadan and community.', 'Habla en inglés sobre la mezquita, el Ramadán y la comunidad.', 'Parle en anglais des mosquées, du Ramadan et de la communauté.', 'Sprich auf Englisch über die Moschee, Ramadan und Gemeinschaft.', 'تحدّث بالإنجليزية عن المسجد ورمضان والمجتمع.'],
  ['Kültür ve günlük konuşma', 'Culture and everyday conversation', 'Cultura y conversación cotidiana', 'Culture et conversation quotidienne', 'Kultur und Alltagsgespräche', 'الثقافة والمحادثة اليومية'],
];

const languages = ['en', 'es', 'fr', 'de', 'ar'];
export const islamicLessonLocales = Object.fromEntries(languages.map((language, index) => [
  language,
  Object.fromEntries([
    ...metadata.map(row => [row[0], row[index + 1]]),
    ...lessonWords.flatMap(words => words.map(row => [row[1], row[index + 2]])),
  ]),
]));

export const islamicUnit = {
  title: metadata[8][0],
  description: metadata[9][0],
  difficulty: metadata[10][0],
  start: 16,
};

const icons = ['☾', '✦', '♡', '◇'];
// Each lesson includes a written question with a single unambiguous expected term.
const writtenQuestions = [0, 0, 1, 1];

export const islamicLessons = lessonWords.map((words, lessonIndex) => ({
  title: metadata[lessonIndex * 2][0],
  description: metadata[lessonIndex * 2 + 1][0],
  icon: icons[lessonIndex],
  difficulty: 17 + lessonIndex,
  questions: words.map(([english, turkish], index) => {
    if (index === writtenQuestions[lessonIndex]) {
      return { prompt: `“${turkish}” kelimesini İngilizce yaz.`, answer: english };
    }

    const toEnglish = index % 3 === 1;
    const column = toEnglish ? 0 : 1;
    const answer = toEnglish ? english : turkish;
    const choices = [words[(index + 1) % words.length][column], words[(index + 2) % words.length][column]];
    choices.splice((index + lessonIndex + Math.floor(index / 3)) % 3, 0, answer);
    return {
      prompt: toEnglish ? `“${turkish}” İngilizcede nasıl söylenir?` : `“${english}” ne demek?`,
      choices,
      answer,
      audio: toEnglish ? undefined : english,
    };
  }),
}));
