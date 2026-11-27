import { lessons } from './lessons.js';

const storageKey = 'mahmud-lingo-v1';
const themeKey = 'mahmud-lingo-theme';
const themePicker = document.querySelector('#theme');
const themeOptions = [...themePicker.querySelectorAll('[data-theme-option]')];
const systemTheme = window.matchMedia('(prefers-color-scheme: light)');
const root = document.documentElement;
const themeColor = document.querySelector('meta[name="theme-color"]');

function syncThemePicker() {
  const theme = root.dataset.theme ?? '';
  const selected = themeOptions.find(option => option.dataset.themeOption === theme) ?? themeOptions[0];
  if (selected.dataset.themeOption) root.dataset.theme = selected.dataset.themeOption;
  else delete root.dataset.theme;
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
    if (theme) localStorage.setItem(themeKey, theme);
    else localStorage.removeItem(themeKey);
  } catch {
    // Keep the theme active for the current page.
  }
  syncThemePicker();
});
systemTheme.addEventListener('change', syncThemePicker);
syncThemePicker();

const dailyGoal = 20;
const lessonXp = 10;
const main = document.querySelector('#main');
const summary = document.querySelector('#summary');
const dialog = document.querySelector('#lesson');
const exercise = document.querySelector('#exercise');
const progress = document.querySelector('#lesson-progress');
const position = document.querySelector('#position');
const feedbackSound = document.querySelector('#feedback-sound');
let feedbackAudio;
let view = 'learn';
let session;
let state = { completed: [], days: {} };

try {
  const saved = JSON.parse(localStorage.getItem(storageKey));
  if (Array.isArray(saved?.completed) && saved.days && typeof saved.days === 'object') state = saved;
} catch {
  // Keep the current session usable when browser storage is unavailable.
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

function render() {
  const todayXp = state.days[dayKey()] ?? 0;
  const totalXp = Object.values(state.days).reduce((sum, xp) => sum + xp, 0);
  summary.innerHTML = `
    <div class="course"><span aria-hidden="true">🇬🇧</span><div><strong>İngilizce</strong><small>Başlangıç · A1</small></div></div>
    <section class="panel"><span class="metric-icon" aria-hidden="true">⚡</span><h2>Günlük hedef</h2>
    <p><strong>${todayXp} / ${dailyGoal} XP</strong></p>
    <progress value="${todayXp}" max="${dailyGoal}" aria-label="Günlük XP hedefi"></progress>
    <small>${todayXp >= dailyGoal ? 'Bugünkü hedef tamamlandı!' : 'Her ders 10 XP kazandırır.'}</small></section>
    <section class="panel streak"><span class="metric-icon" aria-hidden="true">🔥</span><div><h2>${streak()} günlük seri</h2><small>Her gün bir dersle serini uzat.</small></div></section>`;

  if (view === 'stats') {
    main.innerHTML = `<header class="page-header"><h1>İlerlemem</h1><p>Öğrenme yolculuğunun özeti.</p></header>
      <div class="stat-grid"><div class="panel"><strong>${totalXp}</strong><span>Toplam XP</span></div>
      <div class="panel"><strong>${state.completed.length} / ${lessons.length}</strong><span>Tamamlanan ders</span></div>
      <div class="panel"><strong>${streak()}</strong><span>Günlük seri</span></div></div>`;
    return;
  }

  const practice = view === 'practice';
  main.innerHTML = `
    <header class="page-header"><h1>${practice ? 'Tekrar' : 'Öğrenme yolu'}</h1>
    <p>${practice ? 'Tamamladığın dersleri yeniden çöz.' : 'İngilizceyi küçük adımlarla öğren.'}</p></header>
    ${practice ? '' : `<section class="banner"><div><span>ÜNİTE 1</span><h2>İlk adımlar</h2><p>Günlük İngilizceye başla.</p></div><div class="banner-art" aria-hidden="true"><i>✧</i><b>Hi!</b><em>Aa</em><i>✦</i></div></section>`}
    <div class="path">${lessons.map((lesson, index) => {
      const completed = state.completed.includes(index);
      if (practice && !completed) return '';
      const locked = index > 0 && !state.completed.includes(index - 1);
      return `<article class="step ${completed ? 'done' : locked ? 'locked' : 'current'}">
        <div class="node" aria-hidden="true">${completed ? '✓' : lesson.icon}</div>
        <div class="step-copy"><h2>${lesson.title}</h2><p>${lesson.description}</p></div>
        <button data-lesson="${index}" ${locked ? 'disabled' : ''} aria-label="${lesson.title} · ${locked ? 'Kilitli' : completed ? 'Tekrar et' : 'Başla'}">${locked ? 'Kilitli' : completed ? 'Tekrar et' : 'Başla'}</button>
      </article>`;
    }).join('') || '<p class="panel">İlk dersini tamamladığında burada tekrar edebilirsin.</p>'}</div>`;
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
  const question = session.questions[session.index];
  progress.max = session.questions.length;
  progress.value = session.index;
  position.textContent = `${session.index + 1} / ${session.questions.length}`;
  exercise.innerHTML = `
    <p class="exercise-label">${lessons[session.lesson].title}</p>
    <h2 id="lesson-title" tabindex="-1">${question.prompt}</h2>
    ${question.audio && 'speechSynthesis' in window ? '<button class="audio" id="listen" type="button">🔊 İngilizce dinle</button>' : ''}
    <form>
      ${question.choices ? `<fieldset><legend class="sr-only">Bir cevap seç</legend>
        ${question.choices.map(choice => `<label class="choice"><input type="radio" name="answer" value="${choice}" required> ${choice}</label>`).join('')}</fieldset>`
        : '<label class="sr-only" for="answer">Cevabın</label><input id="answer" name="answer" type="text" autocomplete="off" required placeholder="Cevabını yaz">'}
      <p id="feedback" aria-live="polite" aria-atomic="true"><span class="feedback-icon" aria-hidden="true"></span><span class="feedback-text"></span></p>
      <button type="submit" class="primary">Kontrol et</button>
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
      if (session.index === session.questions.length) finishLesson();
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

function finishLesson() {
  const { lesson, correct, questions } = session;
  if (!state.completed.includes(lesson)) state.completed.push(lesson);
  const today = dayKey();
  state.days[today] = (state.days[today] ?? 0) + lessonXp;
  let saved = true;
  try {
    localStorage.setItem(storageKey, JSON.stringify(state));
  } catch {
    saved = false;
  }
  progress.value = progress.max;
  exercise.innerHTML = `<p class="exercise-label">+${lessonXp} XP</p><h2 id="lesson-title" tabindex="-1">Ders tamamlandı!</h2>
    <p>${questions.length} sorudan ${correct} tanesini doğru cevapladın.</p>
    ${saved ? '' : '<p>Tarayıcı depolaması kullanılamıyor. İlerlemen bu oturum boyunca görünür.</p>'}
    <button class="primary" type="button">Kapat</button>`;
  exercise.querySelector('button').addEventListener('click', () => dialog.close());
  exercise.querySelector('h2').focus();
  render();
}

document.querySelector('nav').addEventListener('click', event => {
  const button = event.target.closest('[data-view]');
  if (!button) return;
  view = button.dataset.view;
  for (const item of document.querySelectorAll('[data-view]')) item.removeAttribute('aria-current');
  button.setAttribute('aria-current', 'page');
  render();
  main.focus();
});

main.addEventListener('click', event => {
  const button = event.target.closest('[data-lesson]');
  if (!button || button.disabled) return;
  const lesson = Number(button.dataset.lesson);
  session = { lesson, questions: lessons[lesson].questions, index: 0, correct: 0 };
  showQuestion();
  dialog.showModal();
  exercise.querySelector('h2').focus();
});

document.querySelector('#close').addEventListener('click', () => dialog.close());
dialog.addEventListener('close', () => {
  window.speechSynthesis?.cancel();
  const trigger = main.querySelector(`[data-lesson="${session.lesson}"]`);
  (trigger ?? main).focus();
});
render();
