// Each pair is an English expression and its Turkish translation, in course order.
const pairsByLesson = [
  [
    ['Good morning', 'Günaydın'], ['Good evening', 'İyi akşamlar'], ['Good night', 'İyi geceler'],
    ['Goodbye', 'Hoşça kal'], ['Please', 'Lütfen'], ['Sorry', 'Üzgünüm'],
    ['You are welcome', 'Rica ederim'], ['Nice to meet you', 'Tanıştığıma memnun oldum'],
    ['How are you?', 'Nasılsın?'], ['I am fine', 'İyiyim'],
    ['What is your name?', 'Adın ne?'], ['See you later', 'Sonra görüşürüz'],
  ],
  [
    ['Coffee', 'Kahve'], ['Tea', 'Çay'], ['Bread', 'Ekmek'], ['Cheese', 'Peynir'], ['Egg', 'Yumurta'],
    ['Soup', 'Çorba'], ['Sugar', 'Şeker'], ['No sugar, please', 'Şekersiz olsun, lütfen'],
    ['A glass of water', 'Bir bardak su'], ['I want some bread', 'Biraz ekmek istiyorum'],
    ['The bill, please', 'Hesap, lütfen'], ['Can I have some coffee?', 'Biraz kahve alabilir miyim?'],
  ],
  [
    ['Go straight', 'Düz git'], ['Turn right', 'Sağa dön'], ['Stop here', 'Burada dur'],
    ['Where is the park?', 'Park nerede?'], ['The station is near', 'İstasyon yakın'],
    ['The museum is far', 'Müze uzak'], ['Next to the bank', 'Bankanın yanında'],
    ['Across from the school', 'Okulun karşısında'], ['On the left', 'Sol tarafta'],
    ['On the right', 'Sağ tarafta'], ['Is there a bus stop nearby?', 'Yakında bir otobüs durağı var mı?'],
    ['How do I get to the library?', 'Kütüphaneye nasıl giderim?'],
  ],
  [
    ['I have breakfast', 'Kahvaltı yaparım'], ['I brush my teeth', 'Dişlerimi fırçalarım'],
    ['I go to school', 'Okula giderim'], ['I come home', 'Eve gelirim'],
    ['I do my homework', 'Ödevimi yaparım'], ['I go to bed', 'Yatağa giderim'],
    ['I drink water every morning', 'Her sabah su içerim'], ['I cook dinner at home', 'Akşam yemeğini evde yaparım'],
    ['I usually walk to school', 'Genellikle okula yürüyerek giderim'], ['I never skip breakfast', 'Kahvaltıyı hiç atlamam'],
    ['I read before I go to bed', 'Yatmadan önce kitap okurum'], ['I study after dinner', 'Akşam yemeğinden sonra ders çalışırım'],
  ],
  [
    ['One', 'Bir'], ['Two', 'İki'], ['Four', 'Dört'], ['Six', 'Altı'], ['Eight', 'Sekiz'], ['Nine', 'Dokuz'],
    ['Eleven', 'On bir'], ['Twelve', 'On iki'], ['I have three pencils', 'Üç kalemim var'],
    ['There are two books on the table', 'Masada iki kitap var'], ['Six plus two is eight', 'Altı artı iki sekiz eder'],
  ],
  [
    ['White', 'Beyaz'], ['Black', 'Siyah'], ['Purple', 'Mor'], ['Orange', 'Turuncu'],
    ['Pink', 'Pembe'], ['Brown', 'Kahverengi'], ['Light blue', 'Açık mavi'], ['Dark green', 'Koyu yeşil'],
    ['The shoes are both black', 'İki ayakkabı da siyah'], ['My bag is green and white', 'Çantam yeşil ve beyaz'],
    ['What colour is your bike?', 'Bisikletin ne renk?'],
  ],
  [
    ['Mother', 'Anne'], ['Grandmother', 'Büyükanne'], ['Grandfather', 'Büyükbaba'], ['Parents', 'Anne ve baba'],
    ['Cousin', 'Kuzen'], ['I have two sisters', 'İki kız kardeşim var'], ['Her brother is ten', 'Erkek kardeşi on yaşında'],
    ['We live with our grandparents', 'Büyükanne ve büyükbabamızla yaşıyoruz'], ['My sister’s name is Ada', 'Kız kardeşimin adı Ada'],
    ['Do you have any brothers?', 'Erkek kardeşin var mı?'], ['This is a photo of my family', 'Bu ailemin bir fotoğrafı'],
  ],
  [
    ['Horse', 'At'], ['Duck', 'Ördek'], ['Fish', 'Balık'], ['Turtle', 'Kaplumbağa'],
    ['A bird has two wings', 'Bir kuşun iki kanadı vardır'], ['The dog is under the table', 'Köpek masanın altında'],
    ['Can a fish walk?', 'Balık yürüyebilir mi?'], ['Rabbits have long ears', 'Tavşanların uzun kulakları vardır'],
    ['My cat is smaller than your dog', 'Kedim senin köpeğinden daha küçük'],
    ['There are three ducks in the pond', 'Gölette üç ördek var'], ['Both horses can run fast', 'İki at da hızlı koşabilir'],
  ],
  [
    ['There is a lamp next to the bed', 'Yatağın yanında bir lamba var'],
    ['The keys are on the table', 'Anahtarlar masanın üstünde'], ['The bag is behind the door', 'Çanta kapının arkasında'],
    ['Is there a bathroom upstairs?', 'Üst katta banyo var mı?'], ['There are two chairs in the kitchen', 'Mutfakta iki sandalye var'],
    ['Don’t leave the window open', 'Pencereyi açık bırakma'], ['Could you turn off the light?', 'Işığı kapatabilir misin?'],
    ['The sofa is between the windows', 'Kanepe pencerelerin arasında'], ['My room is smaller than yours', 'Odam seninkinden daha küçük'],
    ['We don’t have a garden', 'Bahçemiz yok'], ['The books are on the top shelf', 'Kitaplar en üst rafta'],
  ],
  [
    ['Put your pencil on the desk', 'Kalemini sıranın üzerine koy'], ['Don’t close your notebook yet', 'Defterini henüz kapatma'],
    ['Can you repeat the question?', 'Soruyu tekrar edebilir misin?'], ['I left my notebook at home', 'Defterimi evde bıraktım'],
    ['We have English before lunch', 'Öğle yemeğinden önce İngilizce dersimiz var'], ['I need a new notebook for class', 'Ders için yeni bir deftere ihtiyacım var'],
    ['Who is sitting next to you?', 'Yanında kim oturuyor?'], ['There aren’t any pencils on my desk', 'Sıramda hiç kalem yok'],
    ['Our teacher is writing on the board', 'Öğretmenimiz tahtaya yazıyor'], ['Please write your name at the top', 'Lütfen adını en üste yaz'],
    ['Can I borrow your pencil?', 'Kalemini ödünç alabilir miyim?'],
  ],
  [
    ['On Tuesdays', 'Salı günleri'], ['Every Saturday', 'Her cumartesi'], ['This Thursday', 'Bu perşembe'],
    ['On weekdays', 'Hafta içi'], ['At the weekend', 'Hafta sonu'], ['Monday comes before Tuesday', 'Pazartesi salıdan önce gelir'],
    ['We have no classes on Sunday', 'Pazar günü dersimiz yok'], ['See you next Friday', 'Gelecek cuma görüşürüz'],
    ['Today is Monday, so tomorrow is Tuesday', 'Bugün pazartesi, yani yarın salı'],
    ['I usually visit my family on Sundays', 'Genellikle pazar günleri ailemi ziyaret ederim'],
    ['What do you do on Saturdays?', 'Cumartesi günleri ne yaparsın?'],
  ],
  [
    ['It’s half past three', 'Saat üç buçuk'], ['It’s quarter past nine', 'Saat dokuzu çeyrek geçiyor'],
    ['It’s quarter to seven', 'Saat yediye çeyrek var'], ['At noon', 'Öğle vakti'], ['At midnight', 'Gece yarısında'],
    ['The class starts at eight', 'Ders saat sekizde başlıyor'], ['It takes ten minutes to get there', 'Oraya varmak on dakika sürüyor'],
    ['We have five minutes left', 'Beş dakikamız kaldı'], ['I arrived before six', 'Saat altıdan önce vardım'],
    ['The shop closes at half past five', 'Dükkân saat beş buçukta kapanıyor'],
    ['What time does the train leave?', 'Tren saat kaçta kalkıyor?'],
  ],
  [
    ['It was cloudy yesterday', 'Dün hava bulutluydu'], ['It’s colder today than yesterday', 'Bugün hava dünden daha soğuk'],
    ['Take an umbrella because it’s raining', 'Yağmur yağdığı için şemsiye al'], ['Will it snow tomorrow?', 'Yarın kar yağacak mı?'],
    ['It’s too windy to ride a bike', 'Hava bisiklete binmek için fazla rüzgârlı'], ['The weather is getting warmer', 'Hava ısınıyor'],
    ['It often snows here in winter', 'Burada kışın sık sık kar yağar'], ['It might rain this afternoon', 'Bu öğleden sonra yağmur yağabilir'],
    ['The rain stopped an hour ago', 'Yağmur bir saat önce durdu'], ['What will the weather be like tomorrow?', 'Yarın hava nasıl olacak?'],
    ['We stayed inside because it was cold', 'Hava soğuk olduğu için içeride kaldık'],
  ],
  [
    ['Can I try this on?', 'Bunu deneyebilir miyim?'], ['Do you have this in a smaller size?', 'Bunun daha küçük bedeni var mı?'],
    ['These trousers are too long', 'Bu pantolon çok uzun'], ['I’m just looking, thanks', 'Sadece bakıyorum, teşekkürler'],
    ['Is there a cheaper one?', 'Daha ucuzu var mı?'], ['I’ll pay by card', 'Kartla ödeyeceğim'],
    ['Can I have a receipt, please?', 'Fiş alabilir miyim, lütfen?'], ['This one costs less than that one', 'Bu, şundan daha ucuz'],
    ['How much are those shoes?', 'Şu ayakkabılar ne kadar?'], ['I bought this shirt yesterday', 'Bu gömleği dün aldım'],
    ['I’d like to return these shoes', 'Bu ayakkabıları iade etmek istiyorum'],
  ],
  [
    ['I’m learning to play the guitar', 'Gitar çalmayı öğreniyorum'], ['I’d rather read than watch TV', 'Televizyon izlemektense kitap okumayı tercih ederim'],
    ['My sister is good at drawing', 'Kız kardeşim resim çizmede iyidir'], ['How often do you play tennis?', 'Ne sıklıkla tenis oynarsın?'],
    ['I go swimming twice a week', 'Haftada iki kez yüzmeye giderim'], ['I started painting last year', 'Geçen yıl resim yapmaya başladım'],
    ['I don’t have enough time to practise', 'Pratik yapmak için yeterince zamanım yok'], ['Would you like to play chess?', 'Satranç oynamak ister misin?'],
    ['We’re going to watch a film tonight', 'Bu akşam film izleyeceğiz'], ['I enjoy taking photos of animals', 'Hayvanların fotoğraflarını çekmekten hoşlanırım'],
    ['What do you like doing in your free time?', 'Boş zamanlarında ne yapmayı seversin?'],
  ],
  [
    ['I’m worried about the exam', 'Sınav için endişeliyim'], ['She looks upset today', 'Bugün üzgün görünüyor'],
    ['I felt better after talking to you', 'Seninle konuştuktan sonra daha iyi hissettim'],
    ['I’m too tired to go out tonight', 'Bu akşam dışarı çıkamayacak kadar yorgunum'],
    ['What made you laugh?', 'Seni ne güldürdü?'], ['He’s excited about the trip', 'Gezi için heyecanlı'],
    ['I get nervous when I speak English', 'İngilizce konuşurken gerilirim'],
    ['I was surprised to see her there', 'Onu orada görünce şaşırdım'],
    ['You don’t need to be afraid', 'Korkmana gerek yok'], ['I was angry, but I’m calmer now', 'Kızgındım ama şimdi daha sakinim'],
    ['How did you feel when you heard the news?', 'Haberi duyduğunda nasıl hissettin?'],
  ],
];

export function extraQuestions(lessonIndex) {
  const pairs = pairsByLesson[lessonIndex];
  return pairs.map(([english, turkish], index) => {
    const toEnglish = index % 3 === 1;
    const column = Number(!toEnglish);
    const answer = toEnglish ? english : turkish;
    const choices = [pairs[(index + 1) % pairs.length][column], pairs[(index + 2) % pairs.length][column]];
    choices.splice((index + Math.floor(index / 3) + lessonIndex) % 3, 0, answer);
    return {
      prompt: toEnglish ? `“${turkish}” İngilizcede nasıl söylenir?` : `“${english}” ne demek?`,
      choices,
      answer,
      audio: toEnglish ? undefined : english,
    };
  });
}
