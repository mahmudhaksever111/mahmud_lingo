// Each row contains a language code followed by five greetings and the numbers one to five.
const vocabulary = `tr|Selam|Günaydın|İyi geceler|Teşekkür ederim|Yarın görüşürüz|bir|iki|üç|dört|beş
ug|ياخشىمۇسىز|خەيرلىك ئەتىگەن|خەيرلىك تۈن|رەھمەت|ئەتە كۆرۈشەيلى|بىر|ئىككى|ئۈچ|تۆت|بەش
de|Hallo|Guten Morgen|Gute Nacht|Danke|Bis morgen|eins|zwei|drei|vier|fünf
fr|Salut|Bonjour|Bonne nuit|Merci|À demain|un|deux|trois|quatre|cinq
es|Hola|Buenos días|Buenas noches|Gracias|Hasta mañana|uno|dos|tres|cuatro|cinco
pt|Olá|Bom dia|Boa noite|Obrigado|Até amanhã|um|dois|três|quatro|cinco
it|Ciao|Buongiorno|Buonanotte|Grazie|A domani|uno|due|tre|quattro|cinque
ru|Привет|Доброе утро|Спокойной ночи|Спасибо|До завтра|один|два|три|четыре|пять
uk|Привіт|Доброго ранку|На добраніч|Дякую|До завтра|один|два|три|чотири|п’ять
pl|Cześć|Dzień dobry|Dobranoc|Dziękuję|Do jutra|jeden|dwa|trzy|cztery|pięć
nl|Hallo|Goedemorgen|Goedenacht|Bedankt|Tot morgen|een|twee|drie|vier|vijf
ja|こんにちは|おはようございます|おやすみなさい|ありがとう|また明日|一|二|三|四|五
ko|안녕하세요|좋은 아침이에요|안녕히 주무세요|감사합니다|내일 봐요|하나|둘|셋|넷|다섯
hi|नमस्ते|सुप्रभात|शुभ रात्रि|धन्यवाद|कल मिलेंगे|एक|दो|तीन|चार|पाँच
bn|হ্যালো|সুপ্রভাত|শুভ রাত্রি|ধন্যবাদ|কাল দেখা হবে|এক|দুই|তিন|চার|পাঁচ
ur|سلام|صبح بخیر|شب بخیر|شکریہ|کل ملیں گے|ایک|دو|تین|چار|پانچ
fa|سلام|صبح بخیر|شب بخیر|ممنون|تا فردا|یک|دو|سه|چهار|پنج
id|Halo|Selamat pagi|Selamat malam|Terima kasih|Sampai besok|satu|dua|tiga|empat|lima
ms|Hai|Selamat pagi|Selamat malam|Terima kasih|Jumpa esok|satu|dua|tiga|empat|lima
vi|Xin chào|Chào buổi sáng|Chúc ngủ ngon|Cảm ơn|Hẹn gặp ngày mai|một|hai|ba|bốn|năm
th|สวัสดี|อรุณสวัสดิ์|ราตรีสวัสดิ์|ขอบคุณ|เจอกันพรุ่งนี้|หนึ่ง|สอง|สาม|สี่|ห้า
kk|Сәлем|Қайырлы таң|Қайырлы түн|Рақмет|Ертең кездескенше|бір|екі|үш|төрт|бес
uz|Salom|Xayrli tong|Xayrli tun|Rahmat|Ertagacha|bir|ikki|uch|to‘rt|besh
ky|Салам|Кутман таң|Кутман түн|Рахмат|Эртең көрүшкөнчө|бир|эки|үч|төрт|беш
az|Salam|Sabahınız xeyir|Gecəniz xeyrə|Təşəkkür edirəm|Sabaha qədər|bir|iki|üç|dörd|beş
el|Γεια|Καλημέρα|Καληνύχτα|Ευχαριστώ|Τα λέμε αύριο|ένα|δύο|τρία|τέσσερα|πέντε
sv|Hej|God morgon|God natt|Tack|Vi ses i morgon|ett|två|tre|fyra|fem
sw|Habari|Habari za asubuhi|Usiku mwema|Asante|Tutaonana kesho|moja|mbili|tatu|nne|tano`;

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
ug|سۇ|نان|ئالما|سۈت|چاي|مەكتەپ|كۇتۇپخانا|بازار|باغچا|بېكەت
de|Wasser|Brot|Apfel|Milch|Tee|Schule|Bibliothek|Markt|Park|Bahnhof
fr|eau|pain|pomme|lait|thé|école|bibliothèque|marché|parc|gare
es|agua|pan|manzana|leche|té|escuela|biblioteca|mercado|parque|estación
pt|água|pão|maçã|leite|chá|escola|biblioteca|mercado|parque|estação
it|acqua|pane|mela|latte|tè|scuola|biblioteca|mercato|parco|stazione
ru|вода|хлеб|яблоко|молоко|чай|школа|библиотека|рынок|парк|станция
uk|вода|хліб|яблуко|молоко|чай|школа|бібліотека|ринок|парк|станція
pl|woda|chleb|jabłko|mleko|herbata|szkoła|biblioteka|rynek|park|stacja
nl|water|brood|appel|melk|thee|school|bibliotheek|markt|park|station
ja|水|パン|りんご|牛乳|お茶|学校|図書館|市場|公園|駅
ko|물|빵|사과|우유|차|학교|도서관|시장|공원|역
hi|पानी|रोटी|सेब|दूध|चाय|स्कूल|पुस्तकालय|बाज़ार|पार्क|स्टेशन
bn|পানি|রুটি|আপেল|দুধ|চা|স্কুল|গ্রন্থাগার|বাজার|পার্ক|স্টেশন
ur|پانی|روٹی|سیب|دودھ|چائے|اسکول|کتب خانہ|بازار|پارک|اسٹیشن
fa|آب|نان|سیب|شیر|چای|مدرسه|کتابخانه|بازار|پارک|ایستگاه
id|air|roti|apel|susu|teh|sekolah|perpustakaan|pasar|taman|stasiun
ms|air|roti|epal|susu|teh|sekolah|perpustakaan|pasar|taman|stesen
vi|nước|bánh mì|táo|sữa|trà|trường học|thư viện|chợ|công viên|nhà ga
th|น้ำ|ขนมปัง|แอปเปิล|นม|ชา|โรงเรียน|ห้องสมุด|ตลาด|สวนสาธารณะ|สถานี
kk|су|нан|алма|сүт|шай|мектеп|кітапхана|базар|саябақ|бекет
uz|suv|non|olma|sut|choy|maktab|kutubxona|bozor|bog‘|bekat
ky|суу|нан|алма|сүт|чай|мектеп|китепкана|базар|сейил бак|бекет
az|su|çörək|alma|süd|çay|məktəb|kitabxana|bazar|park|stansiya
el|νερό|ψωμί|μήλο|γάλα|τσάι|σχολείο|βιβλιοθήκη|αγορά|πάρκο|σταθμός
sv|vatten|bröd|äpple|mjölk|te|skola|bibliotek|marknad|park|station
sw|maji|mkate|tufaha|maziwa|chai|shule|maktaba|soko|bustani|kituo`;

export const topicVocabulary = Object.fromEntries(topics.split('\n').map(row => {
  const [code, ...translations] = row.split('|');
  return [code, translations];
}));

export const topicClues = { en: topicVocabulary.en, tr: topicVocabulary.tr };
