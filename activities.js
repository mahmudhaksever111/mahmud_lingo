import { lessons } from './lessons.js';

export const targetLanguages = { en: 'English', es: 'Español', fr: 'Français', de: 'Deutsch', ar: 'العربية' };
export const speechLanguages = { en: 'en-GB', es: 'es-ES', fr: 'fr-FR', de: 'de-DE', ar: 'ar-SA' };

const phrases = [
  ['Hi', 'Hola', 'Salut', 'Hallo', 'مرحبًا'],
  ['Good morning', 'Buenos días', 'Bonjour', 'Guten Morgen', 'صباح الخير'],
  ['Good night', 'Buenas noches', 'Bonne nuit', 'Gute Nacht', 'تصبح على خير'],
  ['Thank you', 'Gracias', 'Merci', 'Danke', 'شكرًا'],
  ['See you tomorrow', 'Hasta mañana', 'À demain', 'Bis morgen', 'إلى الغد'],
  ['I would like some water.', 'Quisiera un poco de agua.', 'Je voudrais de l’eau.', 'Ich hätte gern etwas Wasser.', 'أريد بعض الماء.'],
  ['Where is the station?', '¿Dónde está la estación?', 'Où est la gare ?', 'Wo ist der Bahnhof?', 'أين المحطة؟'],
  ['How much does it cost?', '¿Cuánto cuesta?', 'Combien ça coûte ?', 'Wie viel kostet das?', 'كم سعره؟'],
  ['I need a ticket.', 'Necesito un billete.', 'J’ai besoin d’un billet.', 'Ich brauche eine Fahrkarte.', 'أحتاج إلى تذكرة.'],
  ['Could you help me?', '¿Podría ayudarme?', 'Pourriez-vous m’aider ?', 'Könnten Sie mir helfen?', 'هل يمكنك مساعدتي؟'],
  ['We are going to the market.', 'Vamos al mercado.', 'Nous allons au marché.', 'Wir gehen zum Markt.', 'سنذهب إلى السوق.'],
  ['The shop is closed today.', 'La tienda está cerrada hoy.', 'Le magasin est fermé aujourd’hui.', 'Das Geschäft ist heute geschlossen.', 'المتجر مغلق اليوم.'],
  ['Yesterday I bought some bread.', 'Ayer compré pan.', 'Hier, j’ai acheté du pain.', 'Gestern habe ich Brot gekauft.', 'اشتريت بعض الخبز أمس.'],
  ['Can we meet at noon?', '¿Podemos quedar al mediodía?', 'Pouvons-nous nous retrouver à midi ?', 'Können wir uns mittags treffen?', 'هل يمكننا أن نلتقي عند الظهر؟'],
  ['I will come back on Friday.', 'Volveré el viernes.', 'Je reviendrai vendredi.', 'Ich komme am Freitag zurück.', 'سأعود يوم الجمعة.'],
];

const turkishPhrases = [
  'Selam', 'Günaydın', 'İyi geceler', 'Teşekkür ederim', 'Yarın görüşürüz',
  'Biraz su istiyorum.', 'İstasyon nerede?', 'Ne kadar?', 'Bir bilete ihtiyacım var.', 'Bana yardım edebilir misiniz?',
  'Pazara gidiyoruz.', 'Dükkân bugün kapalı.', 'Dün biraz ekmek aldım.', 'Öğlen buluşabilir miyiz?', 'Cuma günü geri döneceğim.',
];

export const religionTopics = [
  {
    title: ['İslam’ın beş şartı', 'The Five Pillars of Islam'],
    passage: ['İslam’ın beş şartı kelime-i şehadet getirmek, namaz kılmak, zekât vermek, Ramazan ayında oruç tutmak ve gücü yetenler için hacca gitmektir.', 'The Five Pillars of Islam are the declaration of faith, prayer, zakat, fasting during Ramadan, and pilgrimage for those who are able.'],
    items: [
      [['İslam’ın kaç şartı vardır?', 'How many pillars are there in Islam?'], ['Beş', 'Five'], ['Üç', 'Three'], ['Yedi', 'Seven']],
      [['Ramazan ayında yerine getirilen şart hangisidir?', 'Which pillar is observed during Ramadan?'], ['Oruç', 'Fasting'], ['Hac', 'Pilgrimage'], ['Zekât', 'Zakat']],
      [['Gücü yetenlerin Mekke’ye yaptığı ibadetin adı nedir?', 'What is the pilgrimage to Mecca called?'], ['Hac', 'Hajj'], ['İftar', 'Iftar'], ['Ezan', 'Adhan']],
    ],
  },
  {
    title: ['Ramazan ve oruç', 'Ramadan and fasting'],
    passage: ['Ramazan orucu tan yerinin ağarmasıyla başlar ve güneş batınca sona erer. Oruçtan önceki öğüne sahur, orucun açıldığı öğüne iftar denir.', 'The daily Ramadan fast begins at dawn and ends at sunset. The meal before dawn is called suhoor, and the meal that breaks the fast is called iftar.'],
    items: [
      [['Oruçtan önceki öğünün adı nedir?', 'What is the meal before dawn called?'], ['Sahur', 'Suhoor'], ['İftar', 'Iftar'], ['Zekât', 'Zakat']],
      [['İftar ne zaman yapılır?', 'When is iftar?'], ['Güneş batınca', 'At sunset'], ['Öğle vakti', 'At noon'], ['Tan yeri ağarınca', 'At dawn']],
      [['Orucun açıldığı öğünün adı nedir?', 'What is the meal that breaks the fast called?'], ['İftar', 'Iftar'], ['Sahur', 'Suhoor'], ['Hac', 'Hajj']],
    ],
  },
  {
    title: ['Namaz ve kıble', 'Prayer and the qibla'],
    passage: ['Ezan, namaz vaktini duyuran çağrıdır. Müslümanlar namaz kılarken Mekke’deki Kâbe’ye doğru yönelir. Bu yöne kıble denir.', 'The adhan is the call announcing prayer time. Muslims face the Kaaba in Mecca during prayer. This direction is called the qibla.'],
    items: [
      [['Namaz vaktini bildiren çağrı nedir?', 'What is the call announcing prayer time?'], ['Ezan', 'Adhan'], ['Sahur', 'Suhoor'], ['İftar', 'Iftar']],
      [['Namazda dönülen yöne ne denir?', 'What is the direction faced during prayer called?'], ['Kıble', 'Qibla'], ['Minare', 'Minaret'], ['Avlu', 'Courtyard']],
      [['Kâbe hangi şehirdedir?', 'Which city is the Kaaba in?'], ['Mekke', 'Mecca'], ['Kahire', 'Cairo'], ['İstanbul', 'Istanbul']],
    ],
  },
];

export const stories = [
  {
    title: ['Kayıp anahtar', 'The lost key'],
    passage: 'Mina is ready to leave for school, but she cannot find her key. She looks under her bed and inside her bag. Her brother finds it on the kitchen table, next to a glass of water. Mina thanks him and leaves for school.',
    items: [
      ['Where is Mina going?', 'To school', 'To the market', 'To the library'],
      ['Who finds the key?', 'Her brother', 'Mina', 'Her teacher'],
      ['Where was the key?', 'On the kitchen table', 'Under the bed', 'Inside the bag'],
    ],
  },
  {
    title: ['Yağmurlu bir cuma', 'A rainy Friday'],
    passage: 'On Friday, Yusuf plans to ride his bike to the library. It starts raining just as he opens the door. He puts on his coat and takes the bus instead. At the library, he borrows a book about the sea for his little sister.',
    items: [
      ['Why does Yusuf change his plan?', 'It starts raining.', 'His bike breaks.', 'The library closes.'],
      ['How does he get to the library?', 'By bus', 'By bike', 'On foot'],
      ['Who is the book for?', 'His sister', 'His teacher', 'His friend'],
    ],
  },
  {
    title: ['Mahalle bahçesi', 'The community garden'],
    passage: 'Although their first tomato plants did not survive, Leyla and her neighbours decided to try again. This time they asked a gardener for advice. He suggested watering the plants early in the morning. By August they had grown more tomatoes than they could eat, so they shared them with a nearby food bank.',
    items: [
      ['What did they do differently the second time?', 'They asked a gardener for advice.', 'They stopped growing tomatoes.', 'They bought tomatoes from a food bank.'],
      ['When did the gardener suggest watering?', 'Early in the morning', 'At noon', 'Late at night'],
      ['Why did they share the tomatoes?', 'They had more than they could eat.', 'The plants had died.', 'They wanted gardening advice.'],
    ],
  },
];

export function shuffle(items) {
  const shuffled = [...items];
  for (let index = shuffled.length - 1; index > 0; index--) {
    const other = Math.floor(Math.random() * (index + 1));
    [shuffled[index], shuffled[other]] = [shuffled[other], shuffled[index]];
  }
  return shuffled;
}

export function activityQuestion(prompt, answer, alternatives, language, extra = {}) {
  return { plain: true, prompt, answer, choices: alternatives && shuffle([answer, ...alternatives]), language, ...extra };
}

const grammar = [
  ['Every day, {name} ___ to the {place}.', 'goes', 'go', 'going'],
  ['Yesterday, {name} ___ to the {place}.', 'went', 'goes', 'go'],
  ['Tomorrow, {name} will ___ to the {place}.', 'go', 'went', 'goes'],
  ['{name} has never ___ to the {place} before.', 'been', 'went', 'go'],
  ['If {name} had known the {place} was closed, they ___ at home.', 'would have stayed', 'will stay', 'would stay'],
  ['By the time the {place} opened, {name} ___ for an hour.', 'had been waiting', 'has been waiting', 'will be waiting'],
];
const names = ['Mina', 'Yusuf', 'Leyla', 'Sam', 'Lina', 'Omar', 'Adam', 'Noor'];
const places = ['library', 'market', 'museum', 'park', 'station', 'shop', 'bakery', 'café'];

function grammarQuestions(level) {
  const templates = grammar.slice(0, Math.min(grammar.length, 1 + level));
  return shuffle(names).slice(0, 4).map((name, index) => {
    const [sentence, answer, ...alternatives] = templates[(level + index) % templates.length];
    const place = shuffle(places)[0];
    const prompt = sentence.replace('{name}', name).replace('{place}', place);
    return activityQuestion(prompt, answer, alternatives, 'en');
  });
}

export function languageQuestions(code, listening, prompt, level = 0, promptLanguage = 'en') {
  if (code === 'en') {
    const available = lessons.filter(lesson => lesson.difficulty <= Math.min(20, 4 + level * 4));
    const pool = available.flatMap(lesson => lesson.questions);
    if (listening) {
      const audio = [...new Set(pool.map(question => question.audio).filter(Boolean))];
      return shuffle(audio).slice(0, 6).map(answer => activityQuestion(prompt, answer, null, code, { audio: answer, promptLanguage }));
    }
    return shuffle([...shuffle(pool).slice(0, 4), ...grammarQuestions(level)]);
  }

  const column = Object.keys(targetLanguages).indexOf(code);
  const start = level * 5;
  const current = level < 3 ? phrases.slice(start, start + 5) : phrases;
  return shuffle(current).slice(0, 5).map(row => {
    const alternatives = shuffle(current.filter(other => other !== row)).slice(0, 2).map(other => other[column]);
    const clueLanguage = promptLanguage === 'tr' ? 'tr' : 'en';
    const clue = clueLanguage === 'tr' ? turkishPhrases[phrases.indexOf(row)] : row[0];
    return activityQuestion(listening ? prompt : clue, row[column], alternatives, code,
      listening ? { audio: row[column], promptLanguage } : { promptLanguage: clueLanguage });
  });
}
