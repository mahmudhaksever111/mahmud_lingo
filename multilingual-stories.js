const storiesByTopic = [
  {
    en: {
      title: 'The lost key',
      passage: 'Mina is ready to leave for school, but she cannot find her key. She looks under her bed and inside her bag. Her brother finds it on the kitchen table, next to a glass of water. Mina thanks him and leaves for school.',
      items: [
        ['Where is Mina going?', 'To school', 'To the market', 'To the library'],
        ['Who finds the key?', 'Her brother', 'Mina', 'Her teacher'],
        ['Where was the key?', 'On the kitchen table', 'Under the bed', 'Inside the bag'],
      ],
    },
    tr: {
      title: 'Kayıp anahtar',
      passage: 'Mina okula gitmek için hazır, ama anahtarını bulamıyor. Yatağının altına ve çantasının içine bakıyor. Erkek kardeşi anahtarı mutfak masasında, bir bardak suyun yanında buluyor. Mina kardeşine teşekkür edip okula gidiyor.',
      items: [
        ['Mina nereye gidiyor?', 'Okula', 'Pazara', 'Kütüphaneye'],
        ['Anahtarı kim buluyor?', 'Erkek kardeşi', 'Mina', 'Öğretmeni'],
        ['Anahtar neredeydi?', 'Mutfak masasında', 'Yatağın altında', 'Çantanın içinde'],
      ],
    },
    ug: {
      title: 'يوقاپ كەتكەن ئاچقۇچ',
      passage: 'مىنا مەكتەپكە بېرىشقا تەييار، ئەمما ئاچقۇچىنى تاپالمايدۇ. ئۇ كارىۋىتىنىڭ ئاستىغا ۋە سومكىسىنىڭ ئىچىگە قارايدۇ. ئىنىسى ئاچقۇچنى ئاشخانىدىكى ئۈستەلنىڭ ئۈستىدىن، بىر ئىستاكان سۇنىڭ يېنىدىن تاپىدۇ. مىنا ئىنىسىغا رەھمەت ئېيتىپ، مەكتەپكە كېتىدۇ.',
      items: [
        ['مىنا نەگە بارىدۇ؟', 'مەكتەپكە', 'بازارغا', 'كۇتۇپخانىغا'],
        ['ئاچقۇچنى كىم تاپىدۇ؟', 'ئىنىسى', 'مىنا', 'مۇئەللىمى'],
        ['ئاچقۇچ نەدە ئىدى؟', 'ئاشخانىدىكى ئۈستەلنىڭ ئۈستىدە', 'كارىۋاتنىڭ ئاستىدا', 'سومكىنىڭ ئىچىدە'],
      ],
    },
    ar: {
      title: 'المفتاح الضائع',
      passage: 'مينا مستعدة للذهاب إلى المدرسة، لكنها لا تجد مفتاحها. تبحث تحت سريرها وداخل حقيبتها. يجد أخوها المفتاح على طاولة المطبخ بجانب كوب من الماء. تشكره مينا وتذهب إلى المدرسة.',
      items: [
        ['إلى أين تذهب مينا؟', 'إلى المدرسة', 'إلى السوق', 'إلى المكتبة'],
        ['من يجد المفتاح؟', 'أخوها', 'مينا', 'معلمتها'],
        ['أين كان المفتاح؟', 'على طاولة المطبخ', 'تحت السرير', 'داخل الحقيبة'],
      ],
    },
  },
  {
    en: {
      title: 'A rainy Friday',
      passage: 'On Friday, Yusuf plans to ride his bike to the library. It starts raining just as he opens the door. He puts on his coat and takes the bus instead. At the library, he borrows a book about the sea for his little sister.',
      items: [
        ['Why does Yusuf change his plan?', 'It starts raining.', 'His bike breaks.', 'The library closes.'],
        ['How does he get to the library?', 'By bus', 'By bike', 'On foot'],
        ['Who is the book for?', 'His sister', 'His teacher', 'His friend'],
      ],
    },
    tr: {
      title: 'Yağmurlu bir cuma',
      passage: 'Yusuf cuma günü kütüphaneye bisikletle gitmeyi planlıyor. Tam kapıyı açtığında yağmur başlıyor. Paltosunu giyip otobüse biniyor. Kütüphanede küçük kız kardeşi için deniz hakkında bir kitap ödünç alıyor.',
      items: [
        ['Yusuf planını neden değiştiriyor?', 'Yağmur başlıyor.', 'Bisikleti bozuluyor.', 'Kütüphane kapanıyor.'],
        ['Kütüphaneye nasıl gidiyor?', 'Otobüsle', 'Bisikletle', 'Yürüyerek'],
        ['Kitap kimin için?', 'Kız kardeşi için', 'Öğretmeni için', 'Arkadaşı için'],
      ],
    },
    ug: {
      title: 'يامغۇرلۇق جۈمە',
      passage: 'يۈسۈپ جۈمە كۈنى ۋېلىسىپىت بىلەن كۇتۇپخانىغا بارماقچى بولىدۇ. ئۇ ئىشىكنى ئېچىشىغا يامغۇر يېغىشقا باشلايدۇ. ئۇ چاپىنىنى كىيىپ، ئاپتوبۇسقا چىقىدۇ. كۇتۇپخانىدىن سىڭلىسى ئۈچۈن دېڭىز ھەققىدىكى بىر كىتابنى ئارىيەتكە ئالىدۇ.',
      items: [
        ['يۈسۈپ نېمە ئۈچۈن پىلانىنى ئۆزگەرتىدۇ؟', 'يامغۇر يېغىشقا باشلايدۇ.', 'ۋېلىسىپىتى بۇزۇلۇپ قالىدۇ.', 'كۇتۇپخانا تاقىلىدۇ.'],
        ['ئۇ كۇتۇپخانىغا قانداق بارىدۇ؟', 'ئاپتوبۇستا', 'ۋېلىسىپىتتە', 'پىيادە'],
        ['كىتاب كىم ئۈچۈن؟', 'سىڭلىسى ئۈچۈن', 'مۇئەللىمى ئۈچۈن', 'دوستى ئۈچۈن'],
      ],
    },
    ar: {
      title: 'يوم جمعة ممطر',
      passage: 'يخطط يوسف للذهاب إلى المكتبة بدراجته يوم الجمعة. يبدأ المطر في اللحظة التي يفتح فيها الباب. يرتدي معطفه ويستقل الحافلة. في المكتبة يستعير كتابًا عن البحر لأخته الصغيرة.',
      items: [
        ['لماذا يغير يوسف خطته؟', 'يبدأ المطر.', 'تتعطل دراجته.', 'تغلق المكتبة.'],
        ['كيف يذهب إلى المكتبة؟', 'بالحافلة', 'بالدراجة', 'سيرًا على الأقدام'],
        ['لمن الكتاب؟', 'لأخته', 'لمعلمه', 'لصديقه'],
      ],
    },
  },
  {
    en: {
      title: 'The community garden',
      passage: 'Although their first tomato plants did not survive, Leyla and her neighbours decided to try again. This time they asked a gardener for advice. He suggested watering the plants early in the morning. By August they had grown more tomatoes than they could eat, so they shared them with a nearby food bank.',
      items: [
        ['What did they do differently the second time?', 'They asked a gardener for advice.', 'They stopped growing tomatoes.', 'They bought tomatoes from a food bank.'],
        ['When did the gardener suggest watering?', 'Early in the morning', 'At noon', 'Late at night'],
        ['Why did they share the tomatoes?', 'They had more than they could eat.', 'The plants had died.', 'They wanted gardening advice.'],
      ],
    },
    tr: {
      title: 'Mahalle bahçesi',
      passage: 'Leyla ve komşularının ilk domates fideleri kurudu, ama yeniden denemeye karar verdiler. Bu kez bir bahçıvana danıştılar. Bahçıvan bitkileri sabah erkenden sulamalarını önerdi. Ağustos geldiğinde yiyebileceklerinden fazla domates yetiştirmişlerdi. Domatesleri yakındaki bir gıda bankasıyla paylaştılar.',
      items: [
        ['İkinci seferde neyi farklı yaptılar?', 'Bir bahçıvana danıştılar.', 'Domates yetiştirmeyi bıraktılar.', 'Bir gıda bankasından domates aldılar.'],
        ['Bahçıvan ne zaman sulamalarını önerdi?', 'Sabah erkenden', 'Öğle vakti', 'Gece geç saatte'],
        ['Domatesleri neden paylaştılar?', 'Yiyebileceklerinden fazla domatesleri vardı.', 'Bitkiler kurumuştu.', 'Bahçecilik hakkında tavsiye almak istediler.'],
      ],
    },
    ug: {
      title: 'مەھەللە بېغى',
      passage: 'لەيلا بىلەن قوشنىلىرىنىڭ دەسلەپكى پەمىدۇر كۆچەتلىرى قۇرۇپ كەتتى، لېكىن ئۇلار قايتا سىناشنى قارار قىلدى. بۇ قېتىم ئۇلار بىر باغۋەندىن مەسلىھەت سورىدى. باغۋەن كۆچەتلەرگە ئەتىگەندە بالدۇر سۇ قۇيۇشنى تەۋسىيە قىلدى. ئاۋغۇستقىچە ئۇلار ئۆزلىرى يېيەلەيدىغاندىنمۇ كۆپ پەمىدۇر ئۆستۈرۈپ، ئارتۇق پەمىدۇرلارنى يېقىن ئەتراپتىكى يېمەكلىك ياردەم مەركىزىگە بەردى.',
      items: [
        ['ئىككىنچى قېتىم ئۇلار نېمىنى باشقىچە قىلدى؟', 'بىر باغۋەندىن مەسلىھەت سورىدى.', 'پەمىدۇر ئۆستۈرۈشنى توختاتتى.', 'يېمەكلىك ياردەم مەركىزىدىن پەمىدۇر سېتىۋالدى.'],
        ['باغۋەن قاچان سۇ قۇيۇشنى تەۋسىيە قىلدى؟', 'ئەتىگەندە بالدۇر', 'چۈشتە', 'كېچىدە كەچ'],
        ['ئۇلار نېمە ئۈچۈن پەمىدۇرلارنى ھەمبەھرىلىدى؟', 'يېيەلەيدىغاندىنمۇ كۆپ پەمىدۇرى بار ئىدى.', 'كۆچەتلەر قۇرۇپ كەتكەن ئىدى.', 'باغۋەنچىلىك توغرىسىدا مەسلىھەت ئالماقچى ئىدى.'],
      ],
    },
    ar: {
      title: 'حديقة الحي',
      passage: 'على الرغم من أن شتلات الطماطم الأولى ذبلت، قررت ليلى وجيرانها المحاولة من جديد. هذه المرة طلبوا نصيحة من بستاني. اقترح عليهم أن يسقوا النباتات في الصباح الباكر. بحلول أغسطس كانوا قد زرعوا طماطم أكثر مما يستطيعون أكله، فتبرعوا بالفائض لبنك طعام قريب.',
      items: [
        ['ماذا فعلوا بشكل مختلف في المرة الثانية؟', 'طلبوا نصيحة من بستاني.', 'توقفوا عن زراعة الطماطم.', 'اشتروا طماطم من بنك طعام.'],
        ['متى اقترح البستاني أن يسقوا النباتات؟', 'في الصباح الباكر', 'عند الظهر', 'في وقت متأخر من الليل'],
        ['لماذا تبرعوا ببعض الطماطم؟', 'كانت لديهم طماطم أكثر مما يستطيعون أكله.', 'كانت النباتات قد ذبلت.', 'أرادوا الحصول على نصائح عن البستنة.'],
      ],
    },
  },
  {
    en: {
      title: 'The blue scarf',
      passage: 'Aylin is waiting for the bus when she notices a blue scarf on the bench. She asks the people at the stop if the scarf belongs to them. An older woman checks her bag and smiles. Aylin gives her the scarf, and they get on the bus together.',
      items: [
        ['What does Aylin find?', 'A blue scarf', 'A red umbrella', 'A green bag'],
        ['Where does she find it?', 'On a bench', 'Under a seat on the bus', 'In a shop'],
        ['Who takes the scarf?', 'An older woman', 'The bus driver', 'Aylin’s friend'],
      ],
    },
    tr: {
      title: 'Mavi atkı',
      passage: 'Aylin otobüsü beklerken bankta mavi bir atkı görüyor. Duraktakilere atkının kime ait olduğunu soruyor. Yaşlı bir kadın çantasına bakıp gülümsüyor. Aylin atkıyı ona veriyor ve birlikte otobüse biniyorlar.',
      items: [
        ['Aylin ne buluyor?', 'Mavi bir atkı', 'Kırmızı bir şemsiye', 'Yeşil bir çanta'],
        ['Onu nerede buluyor?', 'Bankta', 'Otobüsteki bir koltuğun altında', 'Bir dükkânda'],
        ['Atkıyı kim alıyor?', 'Yaşlı bir kadın', 'Otobüs şoförü', 'Aylin’in arkadaşı'],
      ],
    },
    ug: {
      title: 'كۆك شارپا',
      passage: 'ئايلىن ئاپتوبۇس ساقلاۋاتقاندا ئۇزۇن ئورۇندۇق ئۈستىدە بىر كۆك شارپىنى كۆرىدۇ. ئۇ بېكەتتىكى كىشىلەردىن شارپىنىڭ كىمگە تەۋە ئىكەنلىكىنى سورايدۇ. بىر ياشانغان ئايال سومكىسىنىڭ ئىچىگە قاراپ كۈلۈمسىرەيدۇ. ئايلىن شارپىنى ئۇنىڭغا بېرىدۇ، ئاندىن ئىككىسى بىللە ئاپتوبۇسقا چىقىدۇ.',
      items: [
        ['ئايلىن نېمە تاپىدۇ؟', 'بىر كۆك شارپا', 'بىر قىزىل كۈنلۈك', 'بىر يېشىل سومكا'],
        ['ئۇ شارپىنى نەدىن تاپىدۇ؟', 'ئۇزۇن ئورۇندۇقنىڭ ئۈستىدىن', 'ئاپتوبۇستىكى بىر ئورۇندۇقنىڭ ئاستىدىن', 'بىر دۇكاندىن'],
        ['شارپىنى كىم ئالىدۇ؟', 'بىر ياشانغان ئايال', 'ئاپتوبۇس شوپۇرى', 'ئايلىننىڭ دوستى'],
      ],
    },
    ar: {
      title: 'الوشاح الأزرق',
      passage: 'تنتظر أيلين الحافلة حين تلاحظ وشاحًا أزرق على المقعد. تسأل الناس في المحطة لمن هذا الوشاح. تنظر امرأة مسنة داخل حقيبتها وتبتسم. تعطي أيلين الوشاح للمرأة، ثم تستقلان الحافلة معًا.',
      items: [
        ['ماذا تجد أيلين؟', 'وشاحًا أزرق', 'مظلة حمراء', 'حقيبة خضراء'],
        ['أين تجده؟', 'على مقعد', 'تحت مقعد في الحافلة', 'في متجر'],
        ['من يأخذ الوشاح؟', 'امرأة مسنة', 'سائق الحافلة', 'صديقة أيلين'],
      ],
    },
  },
  {
    en: {
      title: 'A birthday breakfast',
      passage: 'Emir wants to surprise his father on his birthday. He wakes up before everyone else and makes toast. There is no jam, so he puts slices of apple on the toast. When his father comes into the kitchen, they sit down and eat together.',
      items: [
        ['Whose birthday is it?', 'Emir’s father’s', 'Emir’s sister’s', 'Emir’s friend’s'],
        ['What is missing from the kitchen?', 'Jam', 'Bread', 'Apples'],
        ['What does Emir put on the toast?', 'Slices of apple', 'Honey', 'Cheese'],
      ],
    },
    tr: {
      title: 'Doğum günü kahvaltısı',
      passage: 'Emir, babasına doğum gününde sürpriz yapmak istiyor. Herkesten önce uyanıp ekmek kızartıyor. Reçel olmadığı için ekmeğin üzerine elma dilimleri koyuyor. Babası mutfağa gelince birlikte oturup kahvaltı ediyorlar.',
      items: [
        ['Kimin doğum günü?', 'Emir’in babasının', 'Emir’in kız kardeşinin', 'Emir’in arkadaşının'],
        ['Mutfakta ne yok?', 'Reçel', 'Ekmek', 'Elma'],
        ['Emir kızarmış ekmeğe ne koyuyor?', 'Elma dilimleri', 'Bal', 'Peynir'],
      ],
    },
    ug: {
      title: 'تۇغۇلغان كۈنلۈك ناشتا',
      passage: 'ئېمىر دادىسىنى تۇغۇلغان كۈنىدە خۇشال قىلماقچى بولىدۇ. ئۇ ھەممىدىن بۇرۇن ئويغىنىپ، نان قىزىتىدۇ. مۇراببا بولمىغاچقا، ناننىڭ ئۈستىگە ئالما پارچىلىرىنى قويىدۇ. دادىسى ئاشخانىغا كىرگەندە، ئىككىسى ئولتۇرۇپ بىللە ناشتا قىلىدۇ.',
      items: [
        ['كىمنىڭ تۇغۇلغان كۈنى؟', 'ئېمىرنىڭ دادىسىنىڭ', 'ئېمىرنىڭ سىڭلىسىنىڭ', 'ئېمىرنىڭ دوستىنىڭ'],
        ['ئاشخانىدا نېمە يوق؟', 'مۇراببا', 'نان', 'ئالما'],
        ['ئېمىر قىزىغان ناننىڭ ئۈستىگە نېمە قويىدۇ؟', 'ئالما پارچىلىرى', 'ھەسەل', 'پىشلاق'],
      ],
    },
    ar: {
      title: 'فطور عيد الميلاد',
      passage: 'يريد أمير أن يفاجئ أباه في عيد ميلاده. يستيقظ قبل الجميع ويحمص بعض الخبز. لا يوجد مربى، فيضع شرائح التفاح فوق الخبز المحمص. عندما يدخل أبوه المطبخ، يجلسان ويتناولان الفطور معًا.',
      items: [
        ['عيد ميلاد من يحتفلان به؟', 'أبي أمير', 'أخت أمير', 'صديق أمير'],
        ['ما الذي لا يوجد في المطبخ؟', 'المربى', 'الخبز', 'التفاح'],
        ['ماذا يضع أمير على الخبز المحمص؟', 'شرائح التفاح', 'العسل', 'الجبن'],
      ],
    },
  },
  {
    en: {
      title: 'The moon over the village',
      passage: 'While visiting her grandmother, Selma sees a bright moon above the village. She tries to take a picture, but the moon looks tiny on her phone. Her grandmother suggests drawing what she sees. Selma adds the rooftops and the tall tree that she can see from the window.',
      items: [
        ['Who is Selma visiting?', 'Her grandmother', 'Her aunt', 'Her teacher'],
        ['Why does she decide to draw the moon?', 'It looks tiny in the photo.', 'She lost her phone.', 'She cannot see it from the window.'],
        ['What does she add to the drawing?', 'Rooftops and a tall tree', 'A lake and two boats', 'Cars and streetlights'],
      ],
    },
    tr: {
      title: 'Köyün üstündeki ay',
      passage: 'Selma, büyükannesini ziyaret ederken köyün üstünde parlak bir ay görüyor. Fotoğraf çekmeye çalışıyor ama ay telefonunda küçücük görünüyor. Büyükannesi gördüklerini çizmesini öneriyor. Selma, pencereden gördüğü çatıları ve uzun ağacı da resme ekliyor.',
      items: [
        ['Selma kimi ziyaret ediyor?', 'Büyükannesini', 'Teyzesini', 'Öğretmenini'],
        ['Neden ayı çizmeye karar veriyor?', 'Ay fotoğrafta küçücük görünüyor.', 'Telefonunu kaybetti.', 'Ayı pencereden göremiyor.'],
        ['Resmine neler ekliyor?', 'Çatılar ve uzun bir ağaç', 'Bir göl ve iki tekne', 'Arabalar ve sokak lambaları'],
      ],
    },
    ug: {
      title: 'كەنت ئۈستىدىكى ئاي',
      passage: 'سەلما مومىسىنى يوقلاپ بارغاندا، كەنت ئۈستىدە يورۇق ئاينى كۆرىدۇ. ئۇ ئاينى سۈرەتكە تارتماقچى بولىدۇ، ئەمما ئاي تېلېفوندىكى سۈرەتتە بەك كىچىك كۆرۈنىدۇ. مومىسى كۆرگەنلىرىنىڭ رەسىمىنى سىزىشنى تەۋسىيە قىلىدۇ. سەلما دېرىزىدىن كۆرۈنگەن ئۆگزىلەر بىلەن ئېگىز دەرەخنىمۇ رەسىمگە قوشىدۇ.',
      items: [
        ['سەلما كىمنى يوقلاپ بارىدۇ؟', 'مومىسىنى', 'ھاممىسىنى', 'مۇئەللىمىنى'],
        ['ئۇ نېمە ئۈچۈن ئاينىڭ رەسىمىنى سىزىشنى قارار قىلىدۇ؟', 'ئاي سۈرەتتە بەك كىچىك كۆرۈنىدۇ.', 'تېلېفونىنى يوقىتىپ قويىدۇ.', 'ئاينى دېرىزىدىن كۆرەلمەيدۇ.'],
        ['ئۇ رەسىمگە نېمىلەرنى قوشىدۇ؟', 'ئۆگزىلەر بىلەن بىر ئېگىز دەرەخنى', 'بىر كۆل بىلەن ئىككى كېمىنى', 'ماشىنىلار بىلەن كوچا چىراغلىرىنى'],
      ],
    },
    ar: {
      title: 'القمر فوق القرية',
      passage: 'ترى سلمى قمرًا ساطعًا فوق القرية أثناء زيارتها لجدتها. تحاول التقاط صورة، لكن القمر يبدو صغيرًا جدًا على شاشة هاتفها. تقترح جدتها أن ترسم ما تراه. تضيف سلمى إلى رسمتها أسطح المنازل والشجرة الطويلة التي تراها من النافذة.',
      items: [
        ['من تزور سلمى؟', 'جدتها', 'خالتها', 'معلمتها'],
        ['لماذا تقرر أن ترسم القمر؟', 'يبدو صغيرًا جدًا في الصورة.', 'أضاعت هاتفها.', 'لا تراه من النافذة.'],
        ['ماذا تضيف إلى الرسم؟', 'أسطح المنازل وشجرة طويلة', 'بحيرة وقاربين', 'سيارات وأضواء الشارع'],
      ],
    },
  },
  {
    en: {
      title: 'The museum map',
      passage: 'Two friends, Ada and Omar, visit a museum that used to be a train station. They want to see its oldest train, but the arrow on the map is hard to read. They ask a guide for help, and she tells them to follow the painted blue line on the floor. It leads them straight to the train.',
      items: [
        ['What was the museum building used for before?', 'As a train station', 'As a school', 'As a hospital'],
        ['Why do they ask the guide for help?', 'The arrow is hard to read.', 'They have lost their tickets.', 'They cannot find the entrance.'],
        ['How do they find the old train?', 'They follow a blue line.', 'They look out the window.', 'They take an elevator.'],
      ],
    },
    tr: {
      title: 'Müze haritası',
      passage: 'Ada ve Ömer, eskiden tren istasyonu olan bir müzeyi geziyor. Müzedeki en eski treni görmek istiyorlar, ama haritadaki okun yönünü anlamakta zorlanıyorlar. Bir rehberden yardım istiyorlar. Rehber yerdeki mavi çizgiyi takip etmelerini söylüyor. Çizgi onları doğruca trene götürüyor.',
      items: [
        ['Müze binası eskiden ne olarak kullanılıyordu?', 'Tren istasyonu', 'Okul', 'Hastane'],
        ['Rehberden neden yardım istiyorlar?', 'Haritadaki okun yönünü anlayamıyorlar.', 'Biletlerini kaybettiler.', 'Girişi bulamıyorlar.'],
        ['Eski treni nasıl buluyorlar?', 'Mavi çizgiyi takip ediyorlar.', 'Pencereden bakıyorlar.', 'Asansöre biniyorlar.'],
      ],
    },
    ug: {
      title: 'مۇزېينىڭ خەرىتىسى',
      passage: 'ئىككى دوست، ئادا بىلەن ئۆمەر، بۇرۇن پويىز ئىستانسىسى بولغان بىر مۇزېينى زىيارەت قىلىدۇ. ئۇلار مۇزېيدىكى ئەڭ كونا پويىزنى كۆرمەكچى، ئەمما خەرىتىدىكى يا ئوقىنىڭ يۆنىلىشىنى ئايرىيالمايدۇ. ئۇلار بىر يېتەكچىدىن ياردەم سورايدۇ. يېتەكچى ئۇلارغا پولغا سىزىلغان كۆك سىزىقنى بويلاپ مېڭىشنى ئېيتىدۇ. سىزىق ئۇلارنى بىۋاسىتە پويىزنىڭ يېنىغا باشلاپ بارىدۇ.',
      items: [
        ['مۇزېي بىناسى بۇرۇن نېمىگە ئىشلىتىلگەن؟', 'پويىز ئىستانسىسىغا', 'مەكتەپكە', 'دوختۇرخانىغا'],
        ['ئۇلار نېمە ئۈچۈن يېتەكچىدىن ياردەم سورايدۇ؟', 'خەرىتىدىكى يا ئوقىنىڭ يۆنىلىشىنى ئايرىيالمايدۇ.', 'بېلەتلىرىنى يوقىتىپ قويىدۇ.', 'كىرىش ئېغىزىنى تاپالمايدۇ.'],
        ['ئۇلار كونا پويىزنى قانداق تاپىدۇ؟', 'كۆك سىزىقنى بويلاپ ماڭىدۇ.', 'دېرىزىدىن قارايدۇ.', 'لىفىتقا چىقىدۇ.'],
      ],
    },
    ar: {
      title: 'خريطة المتحف',
      passage: 'يزور الصديقان أدا وعمر متحفًا كان في السابق محطة قطار. يريدان رؤية أقدم قطار فيه، لكن يصعب عليهما معرفة الاتجاه الذي يشير إليه السهم على الخريطة. يطلبان المساعدة من مرشدة فتخبرهما أن يتبعا الخط الأزرق المرسوم على الأرض. يقودهما الخط مباشرة إلى القطار.',
      items: [
        ['فيم كان يُستخدم مبنى المتحف من قبل؟', 'محطة قطار', 'مدرسة', 'مستشفى'],
        ['لماذا يطلبان المساعدة من المرشدة؟', 'لا يتضح لهما اتجاه السهم على الخريطة.', 'فقدا تذكرتيهما.', 'لا يجدان المدخل.'],
        ['كيف يجدان القطار القديم؟', 'يتبعان خطًا أزرق.', 'ينظران من النافذة.', 'يستقلان المصعد.'],
      ],
    },
  },
  {
    en: {
      title: 'The fountain in the square',
      passage: 'The fountain in the old square has been dry all winter. In spring, Hana helps her grandfather clear the leaves from its basin. They still cannot get the water to flow, so her grandfather calls the city office. A worker repairs a pipe. When water finally rises from the centre of the fountain, the people in the square stop to watch.',
      items: [
        ['What do Hana and her grandfather remove?', 'Leaves', 'Coins', 'Stones'],
        ['Who repairs the pipe?', 'A city worker', 'Hana', 'Her grandfather'],
        ['What do the people in the square stop to watch?', 'Water rising from the fountain', 'Leaves falling from a tree', 'A parade crossing the square'],
      ],
    },
    tr: {
      title: 'Meydandaki çeşme',
      passage: 'Eski meydandaki fıskiye bütün kış kuru kalmıştı. İlkbaharda Hana, dedesine fıskiyenin havuzundaki yaprakları temizlemede yardım ediyor. Su yine akmayınca dedesi belediyeyi arıyor. Bir görevli boruyu onarıyor. Fıskiyenin ortasından nihayet su yükselince meydandakiler durup izliyor.',
      items: [
        ['Hana ve dedesi neyi temizliyor?', 'Yaprakları', 'Bozuk paraları', 'Taşları'],
        ['Boruyu kim onarıyor?', 'Bir belediye görevlisi', 'Hana', 'Hana’nın dedesi'],
        ['Meydandakiler neyi izlemek için duruyor?', 'Fıskiyeden yükselen suyu', 'Ağaçtan düşen yaprakları', 'Meydandan geçen bir korteji'],
      ],
    },
    ug: {
      title: 'مەيداندىكى سۇ پۈركۈگۈچ',
      passage: 'كونا مەيداندىكى سۇ پۈركۈگۈچ قىش بويى قۇرۇق تۇرغان ئىدى. ئەتىيازدا ھانا بوۋىسىغا كۆلچەكتىكى يوپۇرماقلارنى تازىلاشقا ياردەم قىلىدۇ. سۇ يەنىلا ئاقمىغاچقا، بوۋىسى شەھەرلىك ئىدارىگە تېلېفون قىلىدۇ. بىر ئىشچى تۇرۇبىنى رېمونت قىلىدۇ. ئاخىرى سۇ پۈركۈگۈچنىڭ ئوتتۇرىسىدىن سۇ ئېتىلىپ چىققاندا، مەيداندىكى كىشىلەر توختاپ تاماشا قىلىدۇ.',
      items: [
        ['ھانا بىلەن بوۋىسى نېمىنى تازىلايدۇ؟', 'يوپۇرماقلارنى', 'تەڭگىلەرنى', 'تاشلارنى'],
        ['تۇرۇبىنى كىم رېمونت قىلىدۇ؟', 'شەھەرلىك ئىدارىنىڭ بىر ئىشچىسى', 'ھانا', 'ھانانىڭ بوۋىسى'],
        ['مەيداندىكى كىشىلەر نېمىنى كۆرۈش ئۈچۈن توختايدۇ؟', 'ئېتىلىپ چىقىۋاتقان سۇنى', 'دەرەختىن چۈشۈۋاتقان يوپۇرماقلارنى', 'مەيداندىن ئۆتۈۋاتقان پاراتنى'],
      ],
    },
    ar: {
      title: 'نافورة الساحة',
      passage: 'ظلت النافورة في الساحة القديمة جافة طوال الشتاء. في الربيع تساعد هناء جدها في إزالة الأوراق من حوض النافورة. لا يتدفق الماء رغم ذلك، فيتصل جدها بالبلدية. يصلح أحد عمال البلدية أنبوبًا. وحين يرتفع الماء أخيرًا من وسط النافورة، يتوقف الناس في الساحة للمشاهدة.',
      items: [
        ['ماذا تزيل هناء مع جدها؟', 'الأوراق', 'القطع النقدية', 'الحجارة'],
        ['من يصلح الأنبوب؟', 'أحد عمال البلدية', 'هناء', 'جدها'],
        ['ماذا يتوقف الناس في الساحة لمشاهدته؟', 'الماء وهو يرتفع من النافورة', 'الأوراق وهي تسقط من الشجرة', 'موكب يعبر الساحة'],
      ],
    },
  },
];

export const storyOrder = [0,4,1,3,5,6,7,2];
export const multilingualStories = {
  en: storyOrder.map(i => storiesByTopic[i].en),
  tr: storyOrder.map(i => storiesByTopic[i].tr),
  ug: storyOrder.map(i => storiesByTopic[i].ug),
  ar: storyOrder.map(i => storiesByTopic[i].ar),
};


const addedStories = {"en": [{"title": "Hello, Ali", "passage": "Ali meets Mina. He says hello. Mina smiles.", "items": [["Who smiles?", "Mina", "Ali", "Yusuf"]]}, {"title": "My name", "passage": "I am Sara. I am a student. My friend is Omar.", "items": [["Who is my friend?", "Omar", "Ali", "Mina"]]}, {"title": "Good morning", "passage": "Adam sees his teacher. He says good morning. The teacher says hello.", "items": [["Who does Adam see?", "His teacher", "His brother", "His mother"]]}, {"title": "Thank you", "passage": "Lina has a pen. She gives it to Sami. Sami says thank you.", "items": [["What does Lina give?", "A pen", "A book", "A bag"]]}, {"title": "Red apple", "passage": "Mina has two apples. One is red and one is green. She eats the red apple.", "items": [["Which apple does she eat?", "Red", "Green", "Yellow"]]}, {"title": "Three books", "passage": "Omar has three books. He puts two books in his bag. One stays on the table.", "items": [["How many books stay on the table?", "One", "Two", "Three"]]}, {"title": "A blue bag", "passage": "Sara buys a blue bag. Her sister has a black bag. They go to school.", "items": [["What color is Sara’s bag?", "Blue", "Black", "White"]]}, {"title": "At breakfast", "passage": "Ali drinks milk and eats bread. His sister drinks water. They are happy.", "items": [["What does Ali drink?", "Milk", "Water", "Tea"]]}, {"title": "The school clock", "passage": "Mina gets up at seven. She eats breakfast and walks to school at eight. Her class starts at nine.", "items": [["When does class start?", "At nine", "At seven", "At eight"]]}, {"title": "A tidy room", "passage": "Omar cannot find his notebook. He checks the desk and then looks under his bed. He finds it beside his shoes.", "items": [["Where is the notebook?", "Beside his shoes", "On the desk", "In the kitchen"]]}, {"title": "After school", "passage": "Sara finishes school at three. She goes home, does her homework and helps her mother before dinner.", "items": [["What does Sara do before dinner?", "Helps her mother", "Goes to school", "Sleeps"]]}, {"title": "The library", "passage": "Adam needs a book for class. The library is next to the school. He borrows a book and returns it on Monday.", "items": [["When does he return it?", "Monday", "Friday", "Sunday"]]}, {"title": "A change of plans", "passage": "Lina wanted to visit the park, but it began to rain. Instead, she called her friend and invited her home. They played a game until the rain stopped.", "items": [["Why did Lina stay home?", "It rained", "She lost her keys", "The park was far"]]}, {"title": "At the market", "passage": "Sami asks how much the oranges cost. He has enough money for two kilos, but decides to buy one kilo and save the rest for bread.", "items": [["Why does he buy only one kilo?", "To save money for bread", "He dislikes oranges", "The shop is closed"]]}, {"title": "A missed bus", "passage": "Omar arrived at the bus stop just after the bus left. He checked the timetable and decided to walk because the next bus would arrive in forty minutes.", "items": [["Why did he walk?", "The next bus was late for his plans", "He had no shoes", "He wanted to buy a bus"]]}, {"title": "A helpful neighbor", "passage": "Sara noticed that her neighbor was carrying heavy bags. Although she was in a hurry, she offered to help. The neighbor thanked her and Sara still arrived on time.", "items": [["What did Sara do?", "Helped her neighbor", "Ignored her neighbor", "Bought new bags"]]}], "tr": [{"title": "Merhaba Ali", "passage": "Ali Mina ile karşılaşır. Merhaba der. Mina gülümser.", "items": [["Kim gülümser?", "Mina", "Ali", "Yusuf"]]}, {"title": "Benim adım", "passage": "Ben Sara. Öğrenciyim. Arkadaşım Ömer.", "items": [["Arkadaşım kim?", "Ömer", "Ali", "Mina"]]}, {"title": "Günaydın", "passage": "Adam öğretmenini görür. Günaydın der. Öğretmeni merhaba der.", "items": [["Adam kimi görür?", "Öğretmenini", "Kardeşini", "Annesini"]]}, {"title": "Teşekkürler", "passage": "Lina’nın bir kalemi var. Sami’ye verir. Sami teşekkür eder.", "items": [["Lina ne verir?", "Kalem", "Kitap", "Çanta"]]}, {"title": "Kırmızı elma", "passage": "Mina’nın iki elması var. Biri kırmızı, biri yeşil. Kırmızı elmayı yer.", "items": [["Hangi elmayı yer?", "Kırmızı", "Yeşil", "Sarı"]]}, {"title": "Üç kitap", "passage": "Ömer’in üç kitabı var. İkisini çantasına koyar. Biri masada kalır.", "items": [["Masada kaç kitap kalır?", "Bir", "İki", "Üç"]]}, {"title": "Mavi çanta", "passage": "Sara mavi bir çanta alır. Kardeşinin çantası siyahtır. Okula giderler.", "items": [["Sara’nın çantası ne renk?", "Mavi", "Siyah", "Beyaz"]]}, {"title": "Kahvaltıda", "passage": "Ali süt içer ve ekmek yer. Kardeşi su içer. Mutludurlar.", "items": [["Ali ne içer?", "Süt", "Su", "Çay"]]}, {"title": "Okul saati", "passage": "Mina yedide kalkar. Kahvaltı yapar ve sekizde okula yürür. Dersi dokuzda başlar.", "items": [["Ders ne zaman başlar?", "Dokuzda", "Yedide", "Sekizde"]]}, {"title": "Düzenli oda", "passage": "Ömer defterini bulamaz. Masaya, sonra yatağının altına bakar. Ayakkabılarının yanında bulur.", "items": [["Defter nerede?", "Ayakkabılarının yanında", "Masada", "Mutfakta"]]}, {"title": "Okuldan sonra", "passage": "Sara üçte okuldan çıkar. Eve gider, ödevini yapar ve yemekten önce annesine yardım eder.", "items": [["Yemekten önce ne yapar?", "Annesine yardım eder", "Okula gider", "Uyur"]]}, {"title": "Kütüphane", "passage": "Adam’ın ders için kitaba ihtiyacı var. Kütüphane okulun yanındadır. Kitap ödünç alır ve pazartesi geri verir.", "items": [["Ne zaman geri verir?", "Pazartesi", "Cuma", "Pazar"]]}, {"title": "Plan değişikliği", "passage": "Lina parka gitmek istedi ama yağmur başladı. Arkadaşını arayıp eve davet etti. Yağmur durana kadar oyun oynadılar.", "items": [["Lina neden evde kaldı?", "Yağmur yağdı", "Anahtarını kaybetti", "Park uzaktı"]]}, {"title": "Pazarda", "passage": "Sami portakalların fiyatını sorar. İki kilo alacak parası vardır ama bir kilo alıp kalanını ekmeğe ayırır.", "items": [["Neden bir kilo alır?", "Ekmek için para ayırmak", "Portakalı sevmez", "Dükkan kapalı"]]}, {"title": "Kaçan otobüs", "passage": "Ömer durağa otobüs gittikten hemen sonra geldi. Saatlere baktı ve sonraki otobüs kırk dakika sonra geleceği için yürümeye karar verdi.", "items": [["Neden yürüdü?", "Sonraki otobüsü beklemek istemedi", "Ayakkabısı yoktu", "Otobüs almak istedi"]]}, {"title": "Yardımsever komşu", "passage": "Sara komşusunun ağır çantalar taşıdığını gördü. Acelesi olsa da yardım teklif etti. Komşusu teşekkür etti ve Sara yine zamanında yetişti.", "items": [["Sara ne yaptı?", "Komşusuna yardım etti", "Komşusunu görmezden geldi", "Yeni çanta aldı"]]}]};
for (const code of ["en","tr"]) {
 const old=multilingualStories[code];
 multilingualStories[code]=[...addedStories[code].slice(0,8),...old.slice(0,4),...addedStories[code].slice(8,12),...old.slice(4),...addedStories[code].slice(12)];
}
