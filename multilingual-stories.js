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

export const multilingualStories = {
  en: storiesByTopic.map(story => story.en),
  tr: storiesByTopic.map(story => story.tr),
  ug: storiesByTopic.map(story => story.ug),
  ar: storiesByTopic.map(story => story.ar),
};
