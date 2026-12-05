// Turkish and English text for the progressive religion lessons.
const topics = [
  [
    'Kur’an', 'The Qur’an',
    'Kur’an, İslam’ın kutsal kitabıdır. Bölümlerine sure, sureleri oluşturan bölümlere ayet denir.',
    'The Qur’an is the holy book of Islam. Its chapters are called surahs, and their verses are called ayahs.',
    [
      [['İslam’ın kutsal kitabı hangisidir?', 'What is the holy book of Islam?'], ['Kur’an', 'The Qur’an'], ['Sözlük', 'A dictionary'], ['Atlas', 'An atlas']],
      [['Kur’an’ın bölümlerine ne denir?', 'What are the chapters of the Qur’an called?'], ['Sure', 'Surahs'], ['Ezan', 'Calls to prayer'], ['Bayram', 'Festivals']],
      [['Surelerdeki bölümlere ne denir?', 'What are the verses in a surah called?'], ['Ayet', 'Ayahs'], ['Sahur', 'Suhoor'], ['Minare', 'Minarets']],
    ],
  ],
  [
    'Zekât ve sadaka', 'Zakat and charity',
    'Zekât, şartları sağlayan Müslümanların yerine getirdiği bir paylaşma yükümlülüğüdür. Gönüllü olarak yapılan yardıma sadaka denir.',
    'Zakat is an obligation for Muslims who meet its conditions. Voluntary charity is called sadaqah.',
    [
      [['İslam’ın beş şartından biri olan paylaşma yükümlülüğü nedir?', 'Which obligation to share is one of the Five Pillars?'], ['Zekât', 'Zakat'], ['Sahur', 'Suhoor'], ['Ezan', 'Adhan']],
      [['Gönüllü yardıma ne denir?', 'What is voluntary charity called?'], ['Sadaka', 'Sadaqah'], ['Kıble', 'Qibla'], ['İftar', 'Iftar']],
    ],
  ],
  [
    'Abdest', 'Wudu',
    'Abdest, namaz öncesi yapılan bir temizlik uygulamasıdır. Abdest alırken yüz ve kollar yıkanır.',
    'Wudu is a practice of purification before prayer. The face and arms are washed during wudu.',
    [
      [['Namaz öncesi temizlik uygulamasının adı nedir?', 'What is the practice of purification before prayer called?'], ['Abdest', 'Wudu'], ['İftar', 'Iftar'], ['Hac', 'Hajj']],
      [['Abdestte yıkanan yerlerden biri hangisidir?', 'Which part is washed during wudu?'], ['Yüz', 'The face'], ['Ayakkabı', 'Shoes'], ['Mont', 'A coat']],
    ],
  ],
  [
    'Cami', 'The mosque',
    'Cami, Müslümanların ibadet için bir araya gelebildiği yerdir. Mihrap kıble yönünü gösterir. Minare, birçok camide bulunan kuledir.',
    'A mosque is a place where Muslims can gather to worship. The mihrab indicates the direction of the qibla. A minaret is a tower found at many mosques.',
    [
      [['Camide kıble yönünü ne gösterir?', 'What indicates the qibla in a mosque?'], ['Mihrap', 'The mihrab'], ['Avlu', 'The courtyard'], ['Ayakkabılık', 'The shoe rack']],
      [['Birçok camide bulunan kuleye ne denir?', 'What is the tower found at many mosques called?'], ['Minare', 'A minaret'], ['Seccade', 'A prayer mat'], ['Mihrap', 'A mihrab']],
    ],
  ],
  [
    'Hac', 'Hajj',
    'Hac, İslam’ın beş şartından biridir. Mekke ve çevresinde yapılır. Kâbe’nin etrafında dönmeye tavaf denir.',
    'Hajj is one of the Five Pillars of Islam. It takes place in and around Mecca. Circling the Kaaba is called tawaf.',
    [
      [['Hac hangi şehrin çevresinde yapılır?', 'Around which city does Hajj take place?'], ['Mekke', 'Mecca'], ['Kahire', 'Cairo'], ['Ankara', 'Ankara']],
      [['Kâbe’nin etrafında dönmeye ne denir?', 'What is circling the Kaaba called?'], ['Tavaf', 'Tawaf'], ['İftar', 'Iftar'], ['Abdest', 'Wudu']],
    ],
  ],
  [
    'Bayramlar', 'Eid celebrations',
    'Ramazan Bayramı, Ramazan ayının sonunda kutlanır. Kurban Bayramı, hac günlerine denk gelir. Bayramlarda insanlar birbirini tebrik eder.',
    'Eid al-Fitr is celebrated at the end of Ramadan. Eid al-Adha takes place during the days of Hajj. People greet each other on Eid.',
    [
      [['Ramazan’dan sonra hangi bayram gelir?', 'Which celebration follows Ramadan?'], ['Ramazan Bayramı', 'Eid al-Fitr'], ['Kurban Bayramı', 'Eid al-Adha'], ['Yılbaşı', 'New Year']],
      [['Hac günlerine denk gelen bayram hangisidir?', 'Which celebration takes place during Hajj?'], ['Kurban Bayramı', 'Eid al-Adha'], ['Ramazan Bayramı', 'Eid al-Fitr'], ['Yılbaşı', 'New Year']],
    ],
  ],
  [
    'Selamlaşma', 'Greetings',
    'Selâmün aleyküm, “Esenlik üzerinize olsun” anlamına gelir. Bu selâma “Aleyküm selâm” diye karşılık verilebilir.',
    'As-salamu alaykum means “Peace be upon you.” One can reply with “Wa alaykum as-salam.”',
    [
      [['Selâmün aleyküm ne anlama gelir?', 'What does as-salamu alaykum mean?'], ['Esenlik üzerinize olsun', 'Peace be upon you'], ['İyi geceler', 'Good night'], ['Teşekkür ederim', 'Thank you']],
      [['Selâma nasıl karşılık verilebilir?', 'How can one reply to the greeting?'], ['Aleyküm selâm', 'Wa alaykum as-salam'], ['Sahur', 'Suhoor'], ['İftar', 'Iftar']],
    ],
  ],
  [
    'Komşuya iyilik', 'Kindness to neighbours',
    'İslam’da komşulara iyi davranmaya önem verilir. Bir komşuya yardım etmek ve elindekini paylaşmak buna örnektir.',
    'Islam emphasises kindness to neighbours. Helping a neighbour and sharing what you have are examples.',
    [
      [['Komşuya iyi davranmaya hangisi örnektir?', 'Which is an example of kindness to a neighbour?'], ['İhtiyacı olduğunda yardımcı olmak', 'Helping when they need it'], ['Eşyasını izinsiz almak', 'Taking their things without asking'], ['Kapısını rahatsız etmek için çalmak', 'Knocking just to bother them']],
      [['Hangisi paylaşmaya örnektir?', 'Which is an example of sharing?'], ['Hazırladığın yemekten ikram etmek', 'Offering some food you made'], ['Başkalarının payını almak', 'Taking someone else’s share'], ['Verdiğin sözü unutmak', 'Forgetting a promise']],
    ],
  ],
  [
    'Dua', 'Supplication',
    'Dua, Allah’a yönelip yardım istemeyi veya şükretmeyi içerebilir. Kişi kendi sözleriyle de dua edebilir.',
    'Dua is turning to Allah in supplication, which can include asking for help or giving thanks. A person can make dua in their own words.',
    [
      [['Dua ederken hangisi yapılabilir?', 'What can a person do in dua?'], ['Şükretmek', 'Give thanks'], ['Pazarlık yapmak', 'Bargain at a shop'], ['Bilet almak', 'Buy a ticket']],
      [['Kişi hangi sözlerle dua edebilir?', 'What words can a person use in dua?'], ['Kendi sözleriyle de dua edebilir', 'They can use their own words'], ['Yalnız bir şarkının sözleriyle', 'Only the words of a song'], ['Yalnız sayı sayarak', 'Only by counting']],
    ],
  ],
];

export const extraReligionTopics = topics.map(([titleTr, titleEn, passageTr, passageEn, items]) => ({
  title: [titleTr, titleEn],
  passage: [passageTr, passageEn],
  items,
}));
