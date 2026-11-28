import { extraQuestions } from './extra-questions.js';
import { islamicContextQuestions, islamicUnitDescriptions } from './islamic-context.js';
import { islamicLessons, islamicUnit } from './islamic-lessons.js';

const baseLessons = [
  {
    title: 'İlk kelimeler', description: 'Selamlaş ve kendini tanıt.', icon: '✦',
    questions: [
      { prompt: '“Merhaba” İngilizcede nasıl söylenir?', choices: ['Thanks', 'Hello', 'Goodbye'], answer: 'Hello' },
      { prompt: '“Thank you” ne demek?', choices: ['Hoşça kal', 'Lütfen', 'Teşekkür ederim'], answer: 'Teşekkür ederim', audio: 'Thank you' },
      { prompt: '“Benim adım Ada.” cümlesini İngilizce yaz.', answer: 'My name is Ada' },
    ],
  },
  {
    title: 'Bir kahve, lütfen', description: 'Yiyecek ve içecek sipariş et.', icon: '☕',
    questions: [
      { prompt: '“Water” ne demek?', choices: ['Su', 'Çay', 'Süt'], answer: 'Su', audio: 'Water' },
      { prompt: '“Bir çay, lütfen.” İngilizcede nasıl söylenir?', choices: ['A coffee, please', 'A tea, please', 'Some water, please'], answer: 'A tea, please' },
      { prompt: '“Süt” kelimesini İngilizce yaz.', answer: 'Milk' },
    ],
  },
  {
    title: 'Şehirde', description: 'Adres sor ve yönleri öğren.', icon: '⌖',
    questions: [
      { prompt: '“Where is the station?” ne demek?', choices: ['İstasyon nerede?', 'Otobüs ne zaman?', 'Bilet ne kadar?'], answer: 'İstasyon nerede?', audio: 'Where is the station?' },
      { prompt: '“Sola dön.” İngilizcede nasıl söylenir?', choices: ['Go straight', 'Turn right', 'Turn left'], answer: 'Turn left' },
      { prompt: 'Yön olarak “sağ” kelimesini İngilizce yaz.', answer: 'Right' },
    ],
  },
  {
    title: 'Günlük hayat', description: 'Günlük alışkanlıklarını anlat.', icon: '☀',
    questions: [
      { prompt: '“I read every day.” ne demek?', choices: ['Her gün okurum.', 'Her gün yürürüm.', 'Her sabah çalışırım.'], answer: 'Her gün okurum.', audio: 'I read every day.' },
      { prompt: '“I wake up early.” ne demek?', choices: ['Erken kalkarım.', 'Geç yatarım.', 'Erken giderim.'], answer: 'Erken kalkarım.', audio: 'I wake up early.' },
      { prompt: '“Bugün” kelimesini İngilizce yaz.', answer: 'Today' },
    ],
  },
  {
    title: 'Sayılar', description: 'Birden ona kadar say.', icon: '♯',
    questions: [
      { prompt: '“Three” hangi sayıdır?', choices: ['2', '3', '4'], answer: '3', audio: 'Three' },
      { prompt: '“Yedi”yi İngilizce yaz.', answer: 'Seven' },
      { prompt: 'Hangi kelime “beş” demektir?', choices: ['Four', 'Six', 'Five'], answer: 'Five' },
      { prompt: '“Ten” hangi sayıdır?', choices: ['10', '9', '8'], answer: '10', audio: 'Ten' },
    ],
  },
  {
    title: 'Renkler', description: 'Eşyaları renkleriyle tarif et.', icon: '◐',
    questions: [
      { prompt: '“Yellow” hangi renktir?', choices: ['Sarı', 'Yeşil', 'Mor'], answer: 'Sarı', audio: 'Yellow' },
      { prompt: '“Mavi”yi İngilizce yaz.', answer: 'Blue' },
      { prompt: '“A red bag” ne demek?', choices: ['Yeşil bir çanta', 'Kırmızı bir çanta', 'Kırmızı bir şapka'], answer: 'Kırmızı bir çanta', audio: 'A red bag' },
      { prompt: '“Yeşil” İngilizcede nasıl söylenir?', choices: ['Brown', 'Black', 'Green'], answer: 'Green' },
    ],
  },
  {
    title: 'Ailem', description: 'Aile üyelerini tanıt.', icon: '♡',
    questions: [
      { prompt: '“Sister” ne demek?', choices: ['Anne', 'Kız kardeş', 'Teyze'], answer: 'Kız kardeş', audio: 'Sister' },
      { prompt: '“Babam” İngilizcede nasıl söylenir?', choices: ['My brother', 'My mother', 'My father'], answer: 'My father' },
      { prompt: '“Aile” kelimesini İngilizce yaz.', answer: 'Family' },
      { prompt: '“This is my brother.” ne demek?', choices: ['Bu benim erkek kardeşim.', 'Bu benim kuzenim.', 'Bu benim babam.'], answer: 'Bu benim erkek kardeşim.', audio: 'This is my brother.' },
    ],
  },
  {
    title: 'Hayvanlar', description: 'Evcil hayvanları ve başka hayvanları tanı.', icon: '🐾',
    questions: [
      { prompt: '“Rabbit” hangi hayvandır?', choices: ['Kedi', 'Kuş', 'Tavşan'], answer: 'Tavşan', audio: 'Rabbit' },
      { prompt: '“Köpek” kelimesini İngilizce yaz.', answer: 'Dog' },
      { prompt: '“The cat is small.” ne demek?', choices: ['Kedi küçük.', 'Köpek küçük.', 'Kedi büyük.'], answer: 'Kedi küçük.', audio: 'The cat is small.' },
      { prompt: 'Hangi kelime “kuş” demektir?', choices: ['Horse', 'Bird', 'Duck'], answer: 'Bird' },
    ],
  },
  {
    title: 'Evde', description: 'Odaları ve evdeki eşyaları adlandır.', icon: '⌂',
    questions: [
      { prompt: '“Kitchen” ne demek?', choices: ['Banyo', 'Mutfak', 'Yatak odası'], answer: 'Mutfak', audio: 'Kitchen' },
      { prompt: '“Kapı” kelimesini İngilizce yaz.', answer: 'Door' },
      { prompt: '“The window is open.” ne demek?', choices: ['Pencere açık.', 'Kapı açık.', 'Pencere kapalı.'], answer: 'Pencere açık.', audio: 'The window is open.' },
      { prompt: '“Sandalye” İngilizcede nasıl söylenir?', choices: ['Table', 'Bed', 'Chair'], answer: 'Chair' },
    ],
  },
  {
    title: 'Okulda', description: 'Sınıfta kullanılan kelimeleri öğren.', icon: '✎',
    questions: [
      { prompt: '“Teacher” ne demek?', choices: ['Öğrenci', 'Arkadaş', 'Öğretmen'], answer: 'Öğretmen', audio: 'Teacher' },
      { prompt: '“Kitap” kelimesini İngilizce yaz.', answer: 'Book' },
      { prompt: '“Open your book.” ne demek?', choices: ['Kitabını aç.', 'Kalemini al.', 'Kitabını kapat.'], answer: 'Kitabını aç.', audio: 'Open your book.' },
      { prompt: 'Hangi kelime “kurşun kalem” demektir?', choices: ['Paper', 'Pencil', 'Board'], answer: 'Pencil' },
    ],
  },
  {
    title: 'Haftanın günleri', description: 'Hangi gün olduğunu söyle.', icon: '▦',
    questions: [
      { prompt: '“Monday” hangi gündür?', choices: ['Pazartesi', 'Pazar', 'Salı'], answer: 'Pazartesi', audio: 'Monday' },
      { prompt: '“Cuma” gününü İngilizce yaz.', answer: 'Friday' },
      { prompt: '“Today is Wednesday.” ne demek?', choices: ['Yarın çarşamba.', 'Bugün perşembe.', 'Bugün çarşamba.'], answer: 'Bugün çarşamba.', audio: 'Today is Wednesday.' },
      { prompt: 'Hangi kelime “pazar günü” demektir?', choices: ['Saturday', 'Sunday', 'Thursday'], answer: 'Sunday' },
    ],
  },
  {
    title: 'Saat kaç?', description: 'Saati sor ve söyle.', icon: '◷',
    questions: [
      { prompt: '“What time is it?” ne demek?', choices: ['Hangi gün?', 'Saat kaç?', 'Ne kadar sürer?'], answer: 'Saat kaç?', audio: 'What time is it?' },
      { prompt: '“It is two o’clock.” saat kaç demektir?', choices: ['2.00', '2.30', '12.00'], answer: '2.00', audio: 'It is two o’clock.' },
      { prompt: '“Gece” kelimesini İngilizce yaz.', answer: 'Night' },
      { prompt: '“Saat altıda” İngilizcede nasıl söylenir?', choices: ['At five', 'At seven', 'At six'], answer: 'At six' },
    ],
  },
  {
    title: 'Hava durumu', description: 'Havanın nasıl olduğunu anlat.', icon: '☁',
    questions: [
      { prompt: '“It is sunny.” ne demek?', choices: ['Hava rüzgârlı.', 'Hava yağmurlu.', 'Hava güneşli.'], answer: 'Hava güneşli.', audio: 'It is sunny.' },
      { prompt: 'Hava için “soğuk” kelimesini İngilizce yaz.', answer: 'Cold' },
      { prompt: '“It is raining.” ne demek?', choices: ['Yağmur yağıyor.', 'Kar yağıyor.', 'Hava sıcak.'], answer: 'Yağmur yağıyor.', audio: 'It is raining.' },
      { prompt: '“Rüzgârlı” İngilizcede nasıl söylenir?', choices: ['Cloudy', 'Windy', 'Snowy'], answer: 'Windy' },
    ],
  },
  {
    title: 'Alışveriş', description: 'Fiyat sor ve istediğin eşyayı söyle.', icon: '🛍',
    questions: [
      { prompt: '“How much is this?” ne demek?', choices: ['Bu ne kadar?', 'Bu ne renk?', 'Bu nerede?'], answer: 'Bu ne kadar?', audio: 'How much is this?' },
      { prompt: '“Bir gömlek istiyorum.” İngilizcede nasıl söylenir?', choices: ['I want a coat.', 'I want a hat.', 'I want a shirt.'], answer: 'I want a shirt.' },
      { prompt: '“Ucuz” kelimesini İngilizce yaz.', answer: 'Cheap' },
      { prompt: '“These shoes are expensive.” ne demek?', choices: ['Bu ayakkabılar ucuz.', 'Bu ayakkabılar pahalı.', 'Bu çanta pahalı.'], answer: 'Bu ayakkabılar pahalı.', audio: 'These shoes are expensive.' },
    ],
  },
  {
    title: 'Hobiler', description: 'Neleri yapmayı sevdiğini söyle.', icon: '♫',
    questions: [
      { prompt: '“I like swimming.” ne demek?', choices: ['Koşmayı severim.', 'Yüzmeyi severim.', 'Dans etmeyi severim.'], answer: 'Yüzmeyi severim.', audio: 'I like swimming.' },
      { prompt: '“Müzik” kelimesini İngilizce yaz.', answer: 'Music' },
      { prompt: '“Kitap okumayı severim.” İngilizcede nasıl söylenir?', choices: ['I like drawing.', 'I like singing.', 'I like reading.'], answer: 'I like reading.' },
      { prompt: '“I play football.” ne demek?', choices: ['Futbol oynarım.', 'Futbol izlerim.', 'Basketbol oynarım.'], answer: 'Futbol oynarım.', audio: 'I play football.' },
    ],
  },
  {
    title: 'Duygular', description: 'Nasıl hissettiğini ifade et.', icon: '☺',
    questions: [
      { prompt: '“I am happy.” ne demek?', choices: ['Yorgunum.', 'Üzgünüm.', 'Mutluyum.'], answer: 'Mutluyum.', audio: 'I am happy.' },
      { prompt: '“Yorgun” kelimesini İngilizce yaz.', answer: 'Tired' },
      { prompt: '“Are you okay?” ne demek?', choices: ['İyi misin?', 'Hazır mısın?', 'Aç mısın?'], answer: 'İyi misin?', audio: 'Are you okay?' },
      { prompt: '“Heyecanlıyım.” İngilizcede nasıl söylenir?', choices: ['I am bored.', 'I am excited.', 'I am angry.'], answer: 'I am excited.' },
    ],
  },
];

// Revisit Islamic vocabulary in the everyday lessons where learners can use it.
const islamicReview = [
  { prompt: '“Cami” İngilizcede nasıl söylenir?', choices: ['Courtyard', 'Mosque', 'Prayer room'], answer: 'Mosque' },
  islamicLessons[1].questions[9], // Offering dates
  islamicLessons[0].questions[11], // Asking where the prayer room is
  islamicLessons[0].questions[1], // Prayer
  { prompt: '“Minare” İngilizcede nasıl söylenir?', choices: ['Entrance', 'Courtyard', 'Minaret'], answer: 'Minaret' },
  { prompt: '“Seccade” İngilizcede nasıl söylenir?', choices: ['Prayer mat', 'Food parcel', 'Prayer room'], answer: 'Prayer mat' },
  islamicLessons[3].questions[9], // Visiting relatives at Eid
  islamicLessons[2].questions[7], // Helping neighbours
  islamicLessons[0].questions[9], // Putting shoes on the shelf
  islamicLessons[3].questions[12], // Making Eid cards
  islamicLessons[0].questions[12], // Going to the mosque on Fridays
  islamicLessons[1].questions[4], // Dawn
  islamicLessons[1].questions[11], // Sunset
  islamicLessons[2].questions[3], // Food parcels
  islamicLessons[2].questions[2], // Volunteering
  islamicLessons[2].questions[14], // Making someone smile
];

// Difficulty follows the language used in each lesson, independently of its saved position.
const difficultyByLesson = [3, 4, 7, 8, 1, 2, 5, 6, 9, 11, 10, 12, 13, 14, 15, 16];

export const lessons = [
  ...baseLessons.map((lesson, index) => {
    const questions = [...lesson.questions, ...extraQuestions(index)];
    questions[4] = islamicContextQuestions[index];
    questions[6] = islamicReview[index];
    if (index === 6) {
      questions[5] = { prompt: '“Erkek kardeş” İngilizcede nasıl söylenir?', choices: ['Sister', 'Brother', 'Cousin'], answer: 'Brother' };
    }
    return { ...lesson, difficulty: difficultyByLesson[index], questions };
  }),
  ...islamicLessons,
];

export const units = [
  { title: 'İlk adımlar', description: islamicUnitDescriptions[0], difficulty: 'Başlangıç', start: 0 },
  { title: 'Kelimelerle tanış', description: islamicUnitDescriptions[1], difficulty: 'Temel kelimeler', start: 4 },
  { title: 'Ev, okul ve zaman', description: islamicUnitDescriptions[2], difficulty: 'Cümle kurma', start: 8 },
  { title: 'Günlük konuşmalar', description: islamicUnitDescriptions[3], difficulty: 'Günlük konuşma', start: 12 },
  islamicUnit,
];
