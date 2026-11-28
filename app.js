import { lessons, units } from './lessons.js';

const storageKey = 'mahmud-lingo-v1';
const themeKey = 'mahmud-lingo-theme';
const themePicker = document.querySelector('#theme');
const themeOptions = [...themePicker.querySelectorAll('[data-theme-option]')];
const systemTheme = window.matchMedia('(prefers-color-scheme: light)');
const root = document.documentElement;
const themeColor = document.querySelector('meta[name="theme-color"]');

function syncThemePicker() {
  const theme = root.dataset.theme ?? 'system';
  const selected = themeOptions.find(option => option.dataset.themeOption === theme) ?? themeOptions[0];
  if (selected.dataset.themeOption === 'system') delete root.dataset.theme;
  else root.dataset.theme = selected.dataset.themeOption;
  for (const option of themeOptions) {
    option.setAttribute('aria-pressed', String(option === selected));
  }
  themeColor.content = getComputedStyle(root).getPropertyValue('--bg').trim();
}

themePicker.addEventListener('click', event => {
  const option = event.target.closest('[data-theme-option]');
  if (!option) return;
  const theme = option.dataset.themeOption;
  root.dataset.theme = theme;
  try {
    localStorage.setItem(themeKey, theme);
  } catch {
    // Keep the theme active for the current page.
  }
  syncThemePicker();
});
systemTheme.addEventListener('change', syncThemePicker);
syncThemePicker();

const dailyGoal = 150;
const completionXp = 25;
const xpPerCorrectAnswer = 5;
const lessonsToUnlock = 4;
const testThreshold = .75;
const main = document.querySelector('#main');
const summary = document.querySelector('#summary');
const dialog = document.querySelector('#lesson');
const exercise = document.querySelector('#exercise');
const progress = document.querySelector('#lesson-progress');
const position = document.querySelector('#position');
const feedbackSound = document.querySelector('#feedback-sound');
const avatarDialog = document.querySelector('#avatar-dialog');
const avatarOptions = document.querySelector('#avatar-options');
const avatars = { fox: ['🦊', 'Tilki'], panda: ['🐼', 'Panda'], frog: ['🐸', 'Kurbağa'],
  cat: ['🐱', 'Kedi'], koala: ['🐨', 'Koala'], rabbit: ['🐰', 'Tavşan'] };
let feedbackAudio;
let view = 'learn';
let session;
let state = loadProgress();

function loadProgress() {
  try {
    const saved = JSON.parse(localStorage.getItem(storageKey));
    if (Array.isArray(saved?.completed) && saved.days && typeof saved.days === 'object') return saved;
  } catch {
    // Keep the current session usable when browser storage is unavailable.
  }
  return { completed: [], days: {} };
}

function saveProgress() {
  try {
    localStorage.setItem(storageKey, JSON.stringify(state));
    return true;
  } catch {
    return false;
  }
}

function isLessonOpen(index) {
  const testUnlock = Number.isInteger(state.unlockedThrough) ? state.unlockedThrough : 0;
  const lessonUnlock = Math.max(0, ...state.completed.map(lesson => lesson + lessonsToUnlock));
  return Number.isInteger(index) && index >= 0 && index < lessons.length &&
    index <= Math.max(testUnlock, lessonUnlock);
}

function testQuestions(unitIndex) {
  const end = units[unitIndex + 1]?.start ?? lessons.length;
  return lessons.slice(units[unitIndex].start, end)
    .flatMap(({ questions }) => [
      questions[8],
      questions.find(question => !question.choices),
      questions[14],
    ]);
}

function dayKey(date = new Date()) {
  return date.toLocaleDateString('sv-SE');
}

function streak() {
  const date = new Date();
  if (!state.days[dayKey(date)]) date.setDate(date.getDate() - 1);
  let count = 0;
  while (state.days[dayKey(date)]) {
    count++;
    date.setDate(date.getDate() - 1);
  }
  return count;
}

function renderUnitTest(unit, index, heading = 'h2') {
  const passed = state.passedTests?.includes(index);
  return `<article class="step unit-test ${passed ? 'done' : ''}">
    <div class="node" aria-hidden="true">${passed ? '✓' : '✎'}</div>
    <div class="step-copy"><${heading}>${unit.title} testi</${heading}>
      <p>${testQuestions(index).length} soru · ${unit.difficulty}${passed ? ' · Geçildi' : ''}</p></div>
    <button type="button" data-test="${index}" aria-label="${unit.title} testi · ${passed ? 'Tekrar et' : 'Testi çöz'}">${passed ? 'Tekrar et' : 'Testi çöz'}</button>
  </article>`;
}

function render() {
  const today = new Date();
  const todayXp = state.days[dayKey(today)] ?? 0;
  const activeDays = Array.from({ length: 7 }, (_, offset) => {
    const date = new Date(today);
    date.setDate(date.getDate() - offset);
    return Boolean(state.days[dayKey(date)]);
  }).filter(Boolean).length;
  const completed = state.completed.length;
  const avatar = Object.hasOwn(avatars, state.avatar) ? state.avatar : 'fox';
  const [avatarIcon, avatarName] = avatars[avatar];
  const totalXp = Object.values(state.days).reduce((sum, xp) => sum + xp, 0);
  summary.innerHTML = `
    <button type="button" class="profile-card" data-edit-avatar aria-haspopup="dialog" aria-label="Avatarı değiştir · ${avatarName}">
      <span class="avatar-icon" aria-hidden="true">${avatarIcon}</span><span><strong>Avatarım</strong><small>${avatarName} · Değiştir</small></span>
    </button>
    <div class="course"><span aria-hidden="true">🇬🇧</span><div><strong>İngilizce</strong><small>Temel İngilizce</small></div></div>
    <section class="panel"><span class="metric-icon" aria-hidden="true">⚡</span><h2>Günlük hedef</h2>
    <p><strong>${todayXp} / ${dailyGoal} XP</strong></p>
    <progress value="${todayXp}" max="${dailyGoal}" aria-label="Günlük XP hedefi"></progress>
    <small>${todayXp >= dailyGoal ? 'Bugünkü hedef tamamlandı!' : `Ders bitirme ${completionXp} XP · Her doğru cevap +${xpPerCorrectAnswer} XP`}</small></section>
    <section class="panel"><h2>Kurs ilerlemesi</h2>
    <p>${completed} / ${lessons.length} ders</p>
    <progress value="${completed}" max="${lessons.length}" aria-label="Tamamlanan dersler"></progress></section>
    <section class="panel streak"><span class="metric-icon" aria-hidden="true">🔥</span><div><h2>${streak()} günlük seri</h2><small>Her gün bir dersle serini uzat.</small></div></section>`;

  if (view === 'stats') {
    main.innerHTML = `<header class="page-header"><h1>İlerlemem</h1><p>Öğrenme yolculuğunun özeti.</p></header>
      <div class="stat-grid"><div class="panel"><strong>${totalXp}</strong><span>Toplam XP</span></div>
      <div class="panel"><strong>${completed} / ${lessons.length}</strong><span>Tamamlanan ders</span>
      <progress value="${completed}" max="${lessons.length}" aria-label="Tamamlanan dersler"></progress></div>
      <div class="panel"><strong>${streak()}</strong><span>Günlük seri</span></div>
      <div class="panel"><strong>${activeDays} / 7</strong><span>Son 7 günde ders çalışılan günler</span>
      <progress value="${activeDays}" max="7" aria-label="Son 7 günde ders çalışılan günler"></progress></div></div>`;
    return;
  }

  if (view === 'tests') {
    main.innerHTML = `<header class="page-header"><h1>Ünite testleri</h1>
      <p>Bir sonraki üniteye atlamak için testi geç. En az %75 doğru cevap gerekiyor.</p></header>
      <div class="path">${units.map((unit, index) => renderUnitTest(unit, index)).join('')}</div>`;
    return;
  }

  const practice = view === 'practice';
  const lessonHeading = practice ? 'h2' : 'h3';
  const cards = lessons.map((lesson, index) => {
    const completed = state.completed.includes(index);
    const open = isLessonOpen(index);
    const jumpUnit = units.findIndex(unit => unit.start === index);
    if (practice ? !completed : !open && jumpUnit <= 0) return '';
    return `<article class="step ${completed ? 'done' : open ? 'current' : 'locked'}">
      <div class="node" aria-hidden="true">${completed ? '✓' : lesson.icon}</div>
      <div class="step-copy"><${lessonHeading}>${lesson.title}</${lessonHeading}><p>${lesson.description}</p><small>Zorluk ${lesson.difficulty}</small></div>
      ${open
        ? `<button type="button" data-lesson="${index}" aria-label="${lesson.title} · ${completed ? 'Tekrar et' : 'Başla'}">${completed ? 'Tekrar et' : 'Başla'}</button>`
        : `<button type="button" data-jump-unit="${jumpUnit}" aria-label="Buraya atla · ${lesson.title}">Buraya atla</button>`}
    </article>`;
  });
  const path = practice
    ? `<div class="path">${cards.join('') || '<p class="panel">İlk dersini tamamladığında burada tekrar edebilirsin.</p>'}</div>`
    : units.map((unit, index) => {
      const unitCards = cards.slice(unit.start, units[index + 1]?.start ?? cards.length).join('');
      return `<section class="unit" aria-labelledby="unit-${index}">
        <header class="banner"><div><span>ÜNİTE ${index + 1} · ${unit.difficulty}</span><h2 id="unit-${index}">${unit.title}</h2><p>${unit.description}</p></div>
        ${index === 0 ? '<div class="banner-art" aria-hidden="true"><i>✧</i><b>Hi!</b><em>Aa</em><i>✦</i></div>' : ''}</header>
        <div class="path">${renderUnitTest(unit, index, 'h3')}${unitCards}</div>
      </section>`;
    }).join('');

  main.innerHTML = `
    <header class="page-header"><h1>${practice ? 'Tekrar' : 'Öğrenme yolu'}</h1>
    <p>${practice ? 'Tamamladığın dersleri yeniden çöz.' : 'İngilizceyi küçük adımlarla öğren.'}</p></header>
    ${path}`;
}

function normalize(value) {
  return value.trim().toLowerCase().replace(/[.!?,]+$/u, '').replace(/\s+/gu, ' ');
}

async function playFeedback(correct) {
  if (!feedbackSound.checked || !window.AudioContext) return;
  try {
    feedbackAudio ??= new AudioContext();
    if (feedbackAudio.state !== 'running') await feedbackAudio.resume();
    if (!dialog.open || !feedbackSound.checked) return;

    window.speechSynthesis?.cancel();
    const start = feedbackAudio.currentTime;
    const notes = correct ? [523.25, 659.25, 783.99] : [329.63, 220];
    notes.forEach((frequency, index) => {
      const time = start + index * 0.1;
      const tone = feedbackAudio.createOscillator();
      const volume = feedbackAudio.createGain();
      tone.type = correct ? 'sine' : 'triangle';
      tone.frequency.value = frequency;
      volume.gain.setValueAtTime(0, time);
      volume.gain.linearRampToValueAtTime(0.07, time + 0.02);
      volume.gain.exponentialRampToValueAtTime(0.001, time + 0.19);
      tone.connect(volume).connect(feedbackAudio.destination);
      tone.start(time);
      tone.stop(time + 0.2);
    });
  } catch {
    // Visual feedback remains available when audio cannot play.
  }
}

function showQuestion() {
  dialog.scrollTop = 0;
  const question = session.questions[session.index];
  progress.max = session.questions.length;
  progress.value = session.index;
  position.textContent = `${session.index + 1} / ${session.questions.length}`;
  exercise.innerHTML = `
    <p class="exercise-label">${session.title}</p>
    <h2 id="lesson-title" tabindex="-1">${question.prompt}</h2>
    ${question.audio && 'speechSynthesis' in window ? '<button class="audio" id="listen" type="button">🔊 Dinle</button>' : ''}
    <form>
      ${question.choices ? `<fieldset><legend class="sr-only">Bir cevap seç</legend>
        ${question.choices.map(choice => `<label class="choice"><input type="radio" name="answer" value="${choice}" required> ${choice}</label>`).join('')}</fieldset>`
        : '<label class="sr-only" for="answer">Cevabın</label><input id="answer" name="answer" type="text" autocomplete="off" required placeholder="Cevabını yaz">'}
      <p id="feedback" aria-live="polite" aria-atomic="true"><span class="feedback-icon" aria-hidden="true"></span><span class="feedback-text"></span></p>
      <button type="submit" class="primary">${session.unit == null ? 'Kontrol et' : 'Cevabı gönder'}</button>
    </form>`;

  exercise.querySelector('#listen')?.addEventListener('click', () => {
    const speech = new SpeechSynthesisUtterance(question.audio);
    speech.lang = 'en-GB';
    speechSynthesis.cancel();
    speechSynthesis.speak(speech);
  });
  const form = exercise.querySelector('form');
  let checked = false;
  form.addEventListener('submit', event => {
    event.preventDefault();
    if (checked) {
      session.index++;
      if (session.index === session.questions.length) finishSession();
      else showQuestion();
      return;
    }
    const answer = new FormData(form).get('answer');
    if (!answer?.trim()) {
      exercise.querySelector('.feedback-text').textContent = 'Bir cevap yaz.';
      exercise.querySelector('#answer')?.focus();
      return;
    }
    const correct = normalize(answer) === normalize(question.answer);
    if (correct) session.correct++;
    if (session.unit != null) {
      if (!correct) session.mistakes.push(question);
      session.index++;
      if (session.index === session.questions.length) finishSession();
      else showQuestion();
      return;
    }
    checked = true;
    const feedback = exercise.querySelector('#feedback');
    feedback.querySelector('.feedback-icon').textContent = correct ? '✓' : '×';
    feedback.querySelector('.feedback-text').textContent = correct ? 'Doğru!' : `Yanlış. Doğru cevap: ${question.answer}`;
    feedback.className = correct ? 'correct' : 'incorrect';
    void playFeedback(correct);
    for (const input of form.querySelectorAll('input')) input.disabled = true;
    const button = form.querySelector('button');
    button.textContent = 'Devam et';
    button.focus();
  });
  exercise.querySelector('h2').focus();
}

function finishSession() {
  dialog.scrollTop = 0;
  position.textContent = `${session.questions.length} / ${session.questions.length}`;
  progress.value = progress.max;
  if (session.unit == null) finishLesson();
  else finishTest();
}

function finishTest() {
  const { unit, correct, questions, mistakes } = session;
  const required = Math.ceil(questions.length * testThreshold);
  const passed = correct >= required;
  const next = units[unit + 1];
  let saved = true;
  if (passed) {
    state.passedTests = [...new Set([...(state.passedTests ?? []), unit])];
    if (next) state.unlockedThrough = Math.max(state.unlockedThrough ?? 0, next.start);
    saved = saveProgress();
  }

  exercise.innerHTML = `<div class="celebration">
    ${passed ? '<div class="confetti" aria-hidden="true">' + '<i></i>'.repeat(12) + '</div>' : ''}
    <h2 id="lesson-title" tabindex="-1">${passed ? 'Testi geçtin!' : 'Biraz daha pratik yap'}</h2>
    <p>${questions.length} soruda ${correct} doğru · Geçme sınırı ${required} doğru</p>
    ${passed && next ? `<p class="goal-celebration">${next.title} ünitesi açıldı!</p>` : ''}
    ${!saved ? '<p>Test sonucu bu oturum boyunca görünür.</p>' : ''}
    ${mistakes.length ? `<details class="test-review"><summary>Yanlış cevapları incele</summary><ul>${mistakes.map(question => `<li>${question.prompt} <strong>${question.answer}</strong></li>`).join('')}</ul></details>` : ''}
    <div class="result-actions"><button class="quiet avatar-close" type="button" data-finish-close>Kapat</button>
    ${passed && next ? `<button class="primary" type="button" data-next-lesson="${next.start}">Yeni üniteye başla</button>` : ''}</div>
  </div>`;
  render();
  exercise.querySelector('h2').focus();
}

function finishLesson() {
  const { lesson, correct, questions } = session;
  const accuracyXp = correct * xpPerCorrectAnswer;
  const lessonXp = completionXp + accuracyXp;
  const accuracy = Math.round(correct * 100 / questions.length);
  if (!state.completed.includes(lesson)) state.completed.push(lesson);
  const today = dayKey();
  const previousXp = state.days[today] ?? 0;
  state.days[today] = previousXp + lessonXp;
  const reachedGoal = previousXp < dailyGoal && state.days[today] >= dailyGoal;
  const saved = saveProgress();
  const nextLessons = view === 'learn' ? lessons.slice(lesson + 1, lesson + 1 + lessonsToUnlock)
    .map((next, offset) => ({ ...next, index: lesson + 1 + offset }))
    .sort((first, second) => first.difficulty - second.difficulty) : [];
  exercise.innerHTML = `<div class="celebration">
    <div class="confetti" aria-hidden="true">${'<i></i>'.repeat(12)}</div>
    <div class="celebration-icon" aria-hidden="true">🎉</div>
    <p class="exercise-label">+${lessonXp} XP</p><h2 id="lesson-title" tabindex="-1">Ders tamamlandı!</h2>
    <p>${correct} / ${questions.length} doğru · %${accuracy} başarı</p>
    <p class="xp-breakdown">${completionXp} XP ders bitirme + ${accuracyXp} XP doğru cevap</p>
    ${reachedGoal ? '<p class="goal-celebration">⚡ Günlük hedefe ulaştın!</p>' : ''}
    ${saved ? '' : '<p>Tarayıcı depolaması kullanılamıyor. İlerlemen bu oturum boyunca görünür.</p>'}
    ${nextLessons.length ? `<h3 class="next-lessons-title">Sonraki dersler</h3>
    <div class="next-lessons">${nextLessons.map(next => `
      <button type="button" data-next-lesson="${next.index}">
        <strong>${next.title}</strong><span>Zorluk ${next.difficulty}</span>
      </button>`).join('')}</div>` : ''}
    <div class="result-actions"><button class="quiet avatar-close" type="button" data-finish-close>Kapat</button></div></div>`;
  exercise.querySelector('h2').focus();
  render();
}

summary.addEventListener('click', event => {
  if (!event.target.closest('[data-edit-avatar]')) return;
  const chosen = Object.hasOwn(avatars, state.avatar) ? state.avatar : 'fox';
  avatarOptions.innerHTML = Object.entries(avatars).map(([key, [icon, name]]) => `
    <button type="button" data-avatar="${key}" aria-pressed="${key === chosen}">
      <span aria-hidden="true">${icon}</span>${name}
    </button>`).join('');
  avatarDialog.showModal();
  avatarOptions.querySelector('[aria-pressed="true"]').focus();
});

avatarOptions.addEventListener('click', event => {
  const option = event.target.closest('[data-avatar]');
  if (!option) return;
  state.avatar = option.dataset.avatar;
  saveProgress();
  avatarDialog.close();
  render();
  summary.querySelector('[data-edit-avatar]').focus();
});

function setView(nextView) {
  view = nextView;
  for (const item of document.querySelectorAll('[data-view]')) {
    if (item.dataset.view === view) item.setAttribute('aria-current', 'page');
    else item.removeAttribute('aria-current');
  }
  render();
}

document.querySelector('nav').addEventListener('click', event => {
  const button = event.target.closest('[data-view]');
  if (!button) return;
  setView(button.dataset.view);
  main.focus();
});

function startSession(options) {
  session = { ...options, index: 0, correct: 0, mistakes: [] };
  showQuestion();
  if (!dialog.open) dialog.showModal();
  exercise.querySelector('h2').focus();
}

function startLesson(lesson) {
  if (!isLessonOpen(lesson)) return;
  startSession({ lesson, title: lessons[lesson].title, questions: lessons[lesson].questions });
}

main.addEventListener('click', event => {
  const lessonButton = event.target.closest('[data-lesson]');
  if (lessonButton) {
    startLesson(Number(lessonButton.dataset.lesson));
    return;
  }
  const testButton = event.target.closest('[data-test], [data-jump-unit]');
  if (!testButton) return;
  const jumpUnit = testButton.dataset.jumpUnit;
  const unit = jumpUnit == null ? Number(testButton.dataset.test) : Number(jumpUnit) - 1;
  startSession({ unit, jumpUnit, title: `${units[unit].title} · Ünite testi`, questions: testQuestions(unit) });
});

exercise.addEventListener('click', event => {
  if (event.target.closest('[data-finish-close]')) dialog.close();
  const next = event.target.closest('[data-next-lesson]');
  if (!next) return;
  if (view !== 'learn') setView('learn');
  startLesson(Number(next.dataset.nextLesson));
});

document.querySelector('#close').addEventListener('click', () => dialog.close());
dialog.addEventListener('close', () => {
  window.speechSynthesis?.cancel();
  const selector = session.jumpUnit != null
    ? `[data-jump-unit="${session.jumpUnit}"], [data-lesson="${units[session.jumpUnit].start}"]`
    : session.unit == null ? `[data-lesson="${session.lesson}"]` : `[data-test="${session.unit}"]`;
  const trigger = main.querySelector(selector);
  (trigger ?? main).focus();
});

const backToTop = document.querySelector('#back-to-top');
const pageTop = document.querySelector('#page-top');
const motionPreference = window.matchMedia('(prefers-reduced-motion: reduce)');

function updateBackToTop() {
  backToTop.hidden = window.scrollY < 320;
}

window.addEventListener('scroll', updateBackToTop, { passive: true });
backToTop.addEventListener('click', () => {
  pageTop.focus({ preventScroll: true });
  window.scrollTo({ top: 0, behavior: motionPreference.matches ? 'instant' : 'smooth' });
});
document.querySelector('#go-to-lesson').addEventListener('click', () => {
  if (view !== 'learn') setView('learn');
  const next = lessons.findIndex((_, index) => isLessonOpen(index) && !state.completed.includes(index));
  const target = main.querySelector(`[data-lesson="${next < 0 ? lessons.length - 1 : next}"]`);
  if (!target) return;
  target.focus({ preventScroll: true });
  target.scrollIntoView({ block: 'center', behavior: motionPreference.matches ? 'instant' : 'smooth' });
});
updateBackToTop();
render();
