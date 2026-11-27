export const lessons = [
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
];
