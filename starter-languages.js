// Each row contains a language code followed by five greetings and the numbers one to five.
const vocabulary = `tr|Selam|Günaydın|İyi geceler|Teşekkür ederim|Yarın görüşürüz|bir|iki|üç|dört|beş
ug|ياخشىمۇسىز|خەيرلىك ئەتىگەن|خەيرلىك تۈن|رەھمەت|ئەتە كۆرۈشەيلى|بىر|ئىككى|ئۈچ|تۆت|بەش`;

export const starterVocabulary = Object.fromEntries(vocabulary.split('\n').map(row => {
  const [code, ...translations] = row.split('|');
  return [code, translations];
}));

export const numberClues = {
  en: ['One', 'Two', 'Three', 'Four', 'Five'],
  tr: ['Bir', 'İki', 'Üç', 'Dört', 'Beş'],
};

// Food and places, in the same order as topicClues.
const topics = `ar|ماء|خبز|تفاحة|حليب|شاي|مدرسة|مكتبة|سوق|حديقة|محطة
en|water|bread|apple|milk|tea|school|library|market|park|station
tr|su|ekmek|elma|süt|çay|okul|kütüphane|pazar|park|istasyon
ug|سۇ|نان|ئالما|سۈت|چاي|مەكتەپ|كۇتۇپخانا|بازار|باغچا|بېكەت`;

export const topicVocabulary = Object.fromEntries(topics.split('\n').map(row => {
  const [code, ...translations] = row.split('|');
  return [code, translations];
}));

export const topicClues = { en: topicVocabulary.en, tr: topicVocabulary.tr };
