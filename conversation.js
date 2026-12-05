const partners = {
  nova: {
    name: 'Nova', topic: 'callCafe',
    lines: [
      ['Hi! Welcome to my café. What would you like to drink?', 'I’d like some tea, please.'],
      ['Would you like something to eat with that?', 'Yes, a sandwich, please.'],
      ['Will you have it here or take it with you?', 'I’ll have it here, thanks.'],
    ],
    farewell: 'Thanks for stopping by my café. See you next time!',
  },
  deniz: {
    name: 'Deniz', topic: 'callTravel',
    lines: [
      ['Hey! I’m planning a trip. Where would you like to go?', 'I’d like to go to London.'],
      ['How would you like to get there?', 'I’d like to go by train.'],
      ['What would you do on your first day?', 'I’d visit a museum.'],
    ],
    farewell: 'That was fun. Have a great trip!',
  },
  sam: {
    name: 'Sam', topic: 'callHobbies',
    lines: [
      ['Hello! What do you like doing in your free time?', 'I like reading books.'],
      ['Who do you usually spend your weekends with?', 'I usually spend them with my friends.'],
      ['What are you going to do next weekend?', 'I’m going to play football.'],
    ],
    farewell: 'Thanks for chatting. Enjoy your weekend!',
  },
};

function portrait(id) {
  return `<div class="call-portrait ${id}" aria-hidden="true"><div class="call-body"></div><div class="call-hair"></div><div class="call-face"><i></i><b></b></div></div>`;
}

export function setupConversation(main, tr) {
  const dialog = document.querySelector('#conversation');
  const stage = dialog.querySelector('.call-screen');
  const heading = dialog.querySelector('h2');
  const prompt = dialog.querySelector('.call-prompt');
  const hint = dialog.querySelector('.call-example');
  const form = dialog.querySelector('form');
  const reply = form.querySelector('input');
  const mic = form.querySelector('[data-mic]');
  const replay = dialog.querySelector('[data-replay]');
  const status = dialog.querySelector('[role="status"]');
  const Recognition = window.SpeechRecognition ?? window.webkitSpeechRecognition;
  let partner;
  let turn;
  let recognition;
  let trigger;

  function stopListening() {
    const active = recognition;
    recognition = undefined;
    active?.abort();
    mic.disabled = false;
  }

  function speak() {
    if (!window.speechSynthesis || !window.SpeechSynthesisUtterance) return;
    window.speechSynthesis.cancel();
    const speech = new SpeechSynthesisUtterance(prompt.textContent);
    speech.lang = 'en-US';
    speech.rate = .9;
    window.speechSynthesis.speak(speech);
  }

  function showTurn() {
    const line = partner.lines[turn];
    prompt.textContent = line?.[0] ?? partner.farewell;
    hint.textContent = line?.[1] ?? '';
    hint.parentElement.open = false;
    hint.parentElement.hidden = !line;
    form.hidden = !line;
    reply.value = '';
    status.textContent = '';
    if (line) reply.focus();
    else heading.focus();
    speak();
  }

  main.addEventListener('click', event => {
    const button = event.target.closest('[data-partner]');
    if (!button || !Object.hasOwn(partners, button.dataset.partner)) return;
    const id = button.dataset.partner;
    partner = partners[id];
    trigger = button;
    turn = 0;
    heading.textContent = partner.name;
    stage.innerHTML = portrait(id);
    dialog.showModal();
    showTurn();
  });

  form.addEventListener('submit', event => {
    event.preventDefault();
    if (!reply.value.trim()) return;
    stopListening();
    turn++;
    showTurn();
  });

  replay.hidden = !window.speechSynthesis;
  replay.addEventListener('click', speak);
  mic.hidden = !Recognition;
  mic.addEventListener('click', () => {
    window.speechSynthesis?.cancel();
    const active = new Recognition();
    recognition = active;
    active.lang = 'en-US';
    active.onresult = event => {
      if (recognition !== active) return;
      reply.value = event.results[0][0].transcript;
      status.textContent = '';
      reply.focus();
    };
    active.onerror = () => {
      if (recognition === active) status.innerHTML = tr('callMicError');
    };
    active.onend = () => {
      if (recognition !== active) return;
      recognition = undefined;
      mic.disabled = false;
    };
    status.innerHTML = tr('callListening');
    mic.disabled = true;
    try {
      active.start();
    } catch {
      recognition = undefined;
      mic.disabled = false;
      status.innerHTML = tr('callMicError');
    }
  });

  dialog.querySelector('[data-hang-up]').addEventListener('click', () => dialog.close());
  dialog.addEventListener('close', () => {
    if (dialog.open) return;
    stopListening();
    window.speechSynthesis?.cancel();
    (trigger?.isConnected ? trigger : main).focus();
  });

  return () => {
    main.innerHTML = `<header class="page-header"><h1>${tr('conversation')}</h1><p>${tr('callHint')}</p></header>
      <div class="call-partners">${Object.entries(partners).map(([id, person]) => `
        <article class="panel call-card">
          ${portrait(id)}
          <h2>${person.name}</h2><p>${tr(person.topic)}</p>
          <button class="primary" type="button" data-partner="${id}" aria-label="${tr('callStart')} · ${person.name}">${tr('callStart')}</button>
        </article>`).join('')}</div>`;
  };
}
