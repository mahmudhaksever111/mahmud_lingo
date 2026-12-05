import { lessons } from './lessons.js';
import { languageOptions } from './i18n.js';
import { extraReligionTopics } from './religion-topics.js';
import { numberClues, starterVocabulary, topicClues, topicVocabulary } from './starter-languages.js';

export const targetLanguages = Object.fromEntries(languageOptions().map(({ code, name }) => [code, name]));
export const speechLanguages = { en: 'en-GB', ar: 'ar-SA', tr: 'tr-TR' };

const phrases = [
  ['Hi', 'مرحبًا'],
  ['Good morning', 'صباح الخير'],
  ['Good night', 'تصبح على خير'],
  ['Thank you', 'شكرًا'],
  ['See you tomorrow', 'إلى الغد'],
  ['I would like some water.', 'أريد بعض الماء.'],
  ['Where is the station?', 'أين المحطة؟'],
  ['How much does it cost?', 'كم سعره؟'],
  ['I need a ticket.', 'أحتاج إلى تذكرة.'],
  ['Could you help me?', 'هل يمكنك مساعدتي؟'],
  ['We are going to the market.', 'سنذهب إلى السوق.'],
  ['The shop is closed today.', 'المتجر مغلق اليوم.'],
  ['Yesterday I bought some bread.', 'اشتريت بعض الخبز أمس.'],
  ['Can we meet at noon?', 'هل يمكننا أن نلتقي عند الظهر؟'],
  ['I will come back on Friday.', 'سأعود يوم الجمعة.'],
  ["I am looking for the library.", "أبحث عن المكتبة."],
  ["Turn left at the corner.", "انعطف يسارًا عند الزاوية."],
  ["Is it far from here?", "هل هو بعيد من هنا؟"],
  ["The museum is next to the park.", "المتحف بجوار الحديقة."],
  ["We can walk there.", "يمكننا الذهاب إلى هناك سيرًا على الأقدام."],
  ["I like reading books.", "أحب قراءة الكتب."],
  ["She plays the guitar.", "هي تعزف على الغيتار."],
  ["They swim on Saturdays.", "يسبحون أيام السبت."],
  ["What do you do on weekends?", "ماذا تفعل في عطلة نهاية الأسبوع؟"],
  ["My friends and I play football.", "ألعب كرة القدم مع أصدقائي."],
];

const turkishPhrases = [
  'Selam', 'Günaydın', 'İyi geceler', 'Teşekkür ederim', 'Yarın görüşürüz',
  'Biraz su istiyorum.', 'İstasyon nerede?', 'Ne kadar?', 'Bir bilete ihtiyacım var.', 'Bana yardım edebilir misiniz?',
  'Pazara gidiyoruz.', 'Dükkân bugün kapalı.', 'Dün biraz ekmek aldım.', 'Öğlen buluşabilir miyiz?', 'Cuma günü geri döneceğim.',
  "Kütüphaneyi arıyorum.",
  "Köşeden sola dön.",
  "Buradan uzak mı?",
  "Müze parkın yanında.",
  "Oraya yürüyerek gidebiliriz.",
  "Kitap okumayı severim.",
  "O gitar çalıyor.",
  "Cumartesi günleri yüzerler.",
  "Hafta sonları ne yaparsın?",
  "Arkadaşlarımla futbol oynarız.",
];

const phrasesPerLesson = 5;
export function starterLessonCount(code) {
  const vocabularySize = starterVocabulary[code]?.length ?? phrases.length;
  return (vocabularySize + topicVocabulary[code].length) / phrasesPerLesson;
}

export function structuredLessonCount(code) {
  return starterLessonCount(code) * 3;
}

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
  ...extraReligionTopics,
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

export function languageQuestions(code, level = 0, promptLanguage = 'en') {
  if (code === 'en') {
    const available = lessons.filter(lesson => lesson.difficulty <= Math.min(20, 4 + level * 4));
    const pool = available.flatMap(lesson => lesson.questions);
    return shuffle([...shuffle(pool).slice(0, 4), ...grammarQuestions(level)]);
  }

  const clueLanguage = promptLanguage === 'tr' && code !== 'tr' ? 'tr' : 'en';
  const clues = clueLanguage === 'tr' ? turkishPhrases : phrases.map(row => row[0]);
  const words = starterVocabulary[code];
  const basicEntries = words
    ? words.map((answer, index) => [answer, index < phrasesPerLesson
      ? clues[index] : numberClues[clueLanguage][index - phrasesPerLesson]])
    : phrases.map(([, arabic], index) => [arabic, clues[index]]);
  const entries = [...basicEntries, ...topicVocabulary[code].map((answer, index) => [answer, topicClues[clueLanguage][index]])];
  const lessonCount = starterLessonCount(code);
  const structured = level < structuredLessonCount(code);
  const topic = level % lessonCount;
  const start = topic * phrasesPerLesson;
  const current = structured ? entries.slice(start, start + phrasesPerLesson) : entries;
  const pass = Math.floor(level / lessonCount);
  return shuffle(current).slice(0, phrasesPerLesson).map((entry, index) => {
    const reverse = (structured ? pass === 1 || (pass === 2 && index % 2 === 1) : level % 2 === 1);
    const answerIndex = reverse ? 1 : 0;
    const alternatives = shuffle(current.filter(other => other !== entry)).slice(0, 2)
      .map(other => other[answerIndex]);
    return activityQuestion(
      entry[1 - answerIndex],
      entry[answerIndex],
      alternatives,
      reverse ? clueLanguage : code,
      { promptLanguage: reverse ? code : clueLanguage },
    );
  });
}


const speakingSentences = {
  tr: ['Merhaba, nasılsın?', 'Bir bardak su istiyorum.', 'Kütüphane nerede?', 'Yarın görüşürüz.', 'Kitap okumayı severim.', 'Bana yardım eder misin?'],
  en: ['Hello, how are you?', 'I would like a glass of water.', 'Where is the library?', 'See you tomorrow.', 'I like reading books.', 'Can you help me?'],
  ug: ['ياخشىمۇسىز؟', 'بىر ئىستاكان سۇ ئىچكۈم بار.', 'كۇتۇپخانا قەيەردە؟', 'ئەتە كۆرۈشەيلى.', 'مەن كىتاب ئوقۇشنى ياخشى كۆرىمەن.', 'ماڭا ياردەم قىلالامسىز؟'],
  ar: ['مرحبًا، كيف حالك؟', 'أريد كوبًا من الماء.', 'أين المكتبة؟', 'أراك غدًا.', 'أحب قراءة الكتب.', 'هل يمكنك مساعدتي؟'],
};

export function speakingQuestions(code) {
  return shuffle(speakingSentences[code]).slice(0, 4).map(answer => ({ answer, audio: answer, language: code }));
}
