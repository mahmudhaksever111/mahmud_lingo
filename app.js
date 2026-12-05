import { chooseLanguage, initialLanguage, languageOptions } from './i18n.js';
import { activityQuestion, languageQuestions, religionTopics, shuffle, speakingQuestions, speechLanguages, structuredLessonCount, targetLanguages } from './activities.js';
import { lessons, units } from './lessons.js';
import { countCompletedLessons, missionRewardGems, missionRewardXp, missionTargets, settleMissionRewards, spendPotion } from './missions.js';
import { parallelCourse, parallelQuestions, parallelTitle } from './course-path.js';
import { multilingualStories } from './multilingual-stories.js';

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
  updateShareUrl();
});
systemTheme.addEventListener('change', syncThemePicker);
syncThemePicker();

const dailyGoal = 150;
const completionXp = 25;
const xpPerCorrectAnswer = 5;
const nextLessonCount = 4;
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
const languageButton = document.querySelector('#interface-language');
const languageDialog = document.querySelector('#language-dialog');
const placementDialog = document.querySelector('#placement-dialog');
const speechRecognition = window.SpeechRecognition ?? window.webkitSpeechRecognition;
const languageSearch = document.querySelector('#language-search');
const languageList = document.querySelector('#language-options');
const languageStatus = document.querySelector('#language-status');
const languages = languageOptions();
const avatars = { fox: '🦊', panda: '🐼', frog: '🐸', cat: '🐱', koala: '🐨', rabbit: '🐰' };
const initial = initialLanguage(new URLSearchParams(window.location.search).get('lang'));
let locale = initial.locale;
let pendingLanguage;
let feedbackAudio;
let activeRecognition;
let readSequence = 0;
let view = 'learn';
let session;
let state = loadProgress();

function updateShareUrl() {
  const url = new URL(window.location.href);
  url.searchParams.set('lang', locale.code);
  url.searchParams.set('theme', root.dataset.theme ?? 'system');
  window.history.replaceState(window.history.state, '', url);
  preserveShareUrlOnBrandLink();
}

function preserveShareUrlOnBrandLink() {
  document.querySelector('#page-top').search = window.location.search;
}

function t(key, params) {
  return locale.t(key, params);
}

function html(value) {
  return String(value).replace(/[&<>"']/g, character => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;',
  })[character]);
}

function tr(key, params) {
  return html(t(key, params));
}

function courseText(value) {
  return html(locale.courseText(value));
}

function questionPrompt(question) {
  if (question.plain) return `<bdi lang="${question.promptLanguage ?? question.language}">${html(question.prompt)}</bdi>`;
  const { shell, quote, quoteLang } = locale.question(question);
  const text = html(quote);
  return html(shell).replace('{text}', () => `<bdi lang="${quoteLang}">${locale.code === 'tr' ? `“${text}”` : text}</bdi>`);
}

function applyLanguage() {
  root.lang = locale.code;
  root.dir = locale.dir;
  document.title = t('pageTitle');
  for (const element of document.querySelectorAll('[data-i18n]')) {
    element.textContent = t(element.dataset.i18n);
  }
  for (const element of document.querySelectorAll('[data-i18n-label]')) {
    element.setAttribute('aria-label', t(element.dataset.i18nLabel));
  }
  for (const element of document.querySelectorAll('[data-i18n-placeholder]')) {
    element.placeholder = t(element.dataset.i18nPlaceholder);
  }
  const current = document.querySelector('#current-language');
  current.lang = locale.code;
  current.textContent = languages.find(language => language.code === locale.code)?.name ?? locale.code;
  render();
}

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
  if (!Number.isInteger(index) || index < 0 || index >= lessons.length) return false;
  if (state.completed.includes(index)) return true;
  const unitIndex = units.findLastIndex(unit => unit.start <= index);
  const { start } = units[unitIndex];
  if (index !== start) return state.completed.includes(index - 1);

  const end = units[unitIndex + 1]?.start ?? lessons.length;
  if (state.completed.some(lesson => lesson >= start && lesson < end)) return true;
  if (unitIndex === 0 || state.passedTests?.includes(unitIndex - 1) || state.unlockedThrough === start) return true;
  const previousStart = units[unitIndex - 1].start;
  return lessons.slice(previousStart, start).every((_, offset) => state.completed.includes(previousStart + offset));
}

function activeLesson() {
  const start = state.selectedLessonStart ?? state.unlockedThrough ?? 0;
  return lessons.findIndex((_, index) => index >= start && isLessonOpen(index) && !state.completed.includes(index));
}

function testQuestions(unitIndex) {
  const end = units[unitIndex + 1]?.start ?? lessons.length;
  return lessons.slice(units[unitIndex].start, end)
    .flatMap(({ questions }) => [
      questions[4],
      questions.find(question => !question.choices),
      questions[8],
    ]);
}

function dayKey(date = new Date()) {
  return date.toLocaleDateString('sv-SE');
}

const freezePrice = 100;

function protectStreak() {
  const date = new Date();
  date.setDate(date.getDate() - 1);
  const yesterday = dayKey(date);
  if (state.freezeCheckedThrough === yesterday) return;
  const lastStudy = Object.keys(state.days).filter(day => day <= yesterday && state.days[day]).sort().at(-1);
  if (lastStudy && state.freezes > 0) {
    const day = new Date(`${lastStudy}T12:00:00`);
    day.setDate(day.getDate() + 1);
    state.frozenDays ??= {};
    while (dayKey(day) <= yesterday && state.freezes > 0) {
      const key = dayKey(day);
      if (!state.frozenDays[key]) {
        if (key <= (state.freezeCheckedThrough ?? '')) break;
        state.frozenDays[key] = true;
        state.freezes--;
      }
      day.setDate(day.getDate() + 1);
    }
  }
  state.freezeCheckedThrough = yesterday;
  saveProgress();
}

function streak() {
  const date = new Date();
  if (!state.days[dayKey(date)]) date.setDate(date.getDate() - 1);
  let count = 0;
  while (state.days[dayKey(date)] || state.frozenDays?.[dayKey(date)]) {
    if (state.days[dayKey(date)]) count++;
    date.setDate(date.getDate() - 1);
  }
  return count;
}

function renderMissions() {
  const completed = countCompletedLessons(state);
  const rewarded = state.rewardedMissions ?? 0;
  const balance = state.gems ?? 0;
  const potions = state.potions ?? 0;
  const heading = `
    <header class="page-header"><h1>${tr('missions')}</h1></header>
    <div class="mission-wallet">
      <div class="panel"><strong><span aria-hidden="true">💎</span> ${html(balance)}</strong><span>${tr('gems')}</span></div>
      <div class="panel"><strong><span aria-hidden="true">🧪</span> ${tr('potionInventory', { count: potions })}</strong>
        <span>${tr('potionHint')}</span></div>
    </div>
`;
  const initialMissions = `<ol class="mission-list">${missionTargets.map((target, index) => {
      const title = t('missionTitle', { number: index + 1 });
      const done = index < rewarded;
      const locked = index > rewarded;
      const progress = locked ? 0 : Math.min(completed, target);
      return `<li class="panel mission-card ${locked ? 'mission-locked' : done ? 'mission-done' : 'mission-active'}">
        <div class="mission-heading"><h2>${html(title)}</h2>
          ${locked ? `<span><span aria-hidden="true">🔒</span> ${tr('locked')}</span>` :
            done ? `<span><span aria-hidden="true">✓</span> ${tr('missionComplete')}</span>` : ''}
        </div>
        <p>${tr('missionGoal', { target })}</p>
        <progress value="${progress}" max="${target}" aria-label="${html(title)}"></progress>
        <p class="mission-progress">${tr('missionProgress', { completed: progress, target })}</p>
        <p class="mission-reward">${tr('missionReward', { xp: missionRewardXp, gems: missionRewardGems })}</p>
        ${!locked && !done && progress === target ? `<p class="mission-progress">${tr('missionPending')}</p>` : ''}
      </li>`;
    }).join('')}</ol>`;
  const shop = `<section class="panel freeze-shop" aria-labelledby="shop-heading">
    <h2 id="shop-heading">${tr('shop')}</h2>
    <h3>❄️ ${tr('streakFreeze')}</h3>
    <p>${tr('freezeHint')}</p>
    <p>${tr('freezeOwned', { count: state.freezes ?? 0 })}</p>
    <button class="primary" type="button" data-buy-freeze ${balance < freezePrice ? 'disabled' : ''}>${tr('buyFreeze', { cost: freezePrice })}</button>
  </section>`;
  main.innerHTML = heading + shop + (rewarded >= missionTargets.length
    ? `${renderDailyMissions()}<details class="mission-history"><summary>${tr('starterMissions')}</summary>${initialMissions}</details>`
    : initialMissions);
}

function dailyMissionGoals(today, correct) {
  const points = state.days[today] ?? 0;
  return [
    ['dailyMissionPoints', 50, points],
    ['dailyMissionStreak', 1, Number(points > 0)],
    ['dailyMissionCorrect', 10, correct],
  ];
}

function renderDailyMissions() {
  const today = dayKey();
  const daily = state.dailyAnswers?.day === today ? state.dailyAnswers : null;
  const goals = dailyMissionGoals(today, daily?.correct ?? 0);
  return `<section class="daily-missions" aria-labelledby="daily-missions-title">
    <h2 id="daily-missions-title">${tr('dailyMissions')}</h2>
    <ol class="mission-list">${goals.map(([key, target, count]) => {
      const progress = Math.min(target, count);
      const done = progress === target;
      const title = tr(key, { target });
      return `<li class="panel mission-card ${done ? 'mission-done' : 'mission-active'}">
        <div class="mission-heading"><h2>${title}</h2>${done ? `<span>✓ ${tr('missionComplete')}</span>` : ''}</div>
        <progress value="${progress}" max="${target}" aria-label="${title}"></progress>
        <p class="mission-progress">${progress} / ${target}</p>
        ${daily?.rewards?.[key] ? `<p class="mission-reward">💎 +${daily.rewards[key]} ${tr('gems')}</p>` : ''}
      </li>`;
    }).join('')}</ol>
  </section>`;
}

function targetLanguage() {
  return Object.hasOwn(targetLanguages, state.targetLanguage) ? state.targetLanguage : 'en';
}

function activityCount(key) {
  return state.activityCounts?.[key] ?? 0;
}

function activityCard({ id, title, icon, description, label = 'start', disabled = false }) {
  return `<article class="step">
    <div class="node" aria-hidden="true">${icon}</div>
    <div class="step-copy"><h2>${html(title)}</h2>${description ? `<p>${html(description)}</p>` : ''}</div>
    <button type="button" data-activity="${id}" aria-label="${html(title)} · ${tr(label)}" ${disabled ? 'disabled' : ''}>${tr(label)}</button>
  </article>`;
}

function activityLanguagePicker(code) {
  const names = new Intl.DisplayNames([locale.code], { type: 'language' });
  return `<label class="target-picker"><span>${tr('targetLanguage')}</span>
    <select id="target-language">${Object.entries(targetLanguages).map(([id, name]) =>
      `<option value="${id}" ${code === id ? 'selected' : ''}>${html(names.of(id) ?? name)}</option>`).join('')}
    </select></label>`;
}

function audioAvailable() {
  return Boolean(window.speechSynthesis && window.SpeechSynthesisUtterance);
}

function religionProgress() {
  return Math.min(religionTopics.length - 1, 1 + religionTopics.findLastIndex((_, index) => activityCount(`religion-${index}`) > 0));
}

function storyKey(code, index) {
  return code === 'en' ? `stories-${index}` : `stories-${code}-${index}`;
}

function storyProgress(code) {
  const stories = multilingualStories[code];
  const completed = stories.findLastIndex((_, index) => activityCount(storyKey(code, index)) > 0);
  return Math.min(stories.length - 1, completed + 1);
}

function parallelKey(code, index) {
  return `course-${code}-${index}`;
}

function isParallelLessonOpen(code, index) {
  return Boolean(parallelCourse[index]) && (index === 0 || activityCount(parallelKey(code, index)) > 0 ||
    activityCount(parallelKey(code, index - 1)) > 0);
}

function mixedCards() {
  return activityCard({ id: 'mixed', title: t('mixedPractice'), icon: '◈', label: 'openActivity' }) +
    activityCard({ id: 'speaking', title: t('speaking'), icon: '◉', label: 'openActivity', disabled: !audioAvailable() || !speechRecognition });
}

function renderActivityView() {
  const code = targetLanguage();
  const index = locale.code === 'tr' ? 0 : 1;
  const story = view === 'stories';
  const speaking = view === 'speaking';
  const enabled = audioAvailable() && Boolean(speechRecognition);
  const topics = story
    ? multilingualStories[code].slice(0, storyProgress(code) + 1)
    : religionTopics.slice(0, religionProgress() + 1);
  const contents = speaking
    ? activityLanguagePicker(code) + activityCard({
      id: 'speaking', title: targetLanguages[code], icon: '◉', disabled: !enabled,
    }) + (enabled ? '' : `<p class="panel">${tr('speechUnavailable')}</p>`)
    : (story ? activityLanguagePicker(code) : '') + `<div class="path">${topics.map((entry, number) => {
      const completed = activityCount(story ? storyKey(code, number) : `religion-${number}`);
      return activityCard({
        id: `${view}-${number}`, title: story ? entry.title : entry.title[index], icon: completed ? '✓' : story ? '▤' : '☾',
        label: completed ? 'repeat' : story ? 'readStory' : 'openTopic',
      });
    }).join('')}</div>`;
  const hint = { speaking: 'speakingHint', religion: 'religionHint', stories: 'storyHint' }[view];
  main.innerHTML = `<header class="page-header"><h1>${tr(view)}</h1><p>${tr(hint)}</p></header>${contents}`;
}

function courseActivities(code) {
  const count = activityCount(`round-${code}`);
  const title = t('extraPractice');
  const description = code === 'en' ? t('practiceDescription') :
    t(count < structuredLessonCount(code) ? 'practiceRound' : 'reviewCourse', { number: count + 1 });
  return activityLanguagePicker(code) + activityCard({ id: 'round', title, description, icon: '✦', label: 'openActivity' });
}

function renderParallelPath(code, practice) {
  const current = parallelCourse.findIndex((_, index) => !activityCount(parallelKey(code, index)));
  const cards = parallelCourse.map((_, index) => {
    const done = activityCount(parallelKey(code, index)) > 0;
    if (practice && !done) return '';
    const open = isParallelLessonOpen(code, index);
    const title = parallelTitle(index, locale.code);
    const label = done ? 'repeat' : 'start';
    return `<article class="step ${done ? 'done' : open ? 'current' : 'locked'}">
      <div class="node" aria-hidden="true">${done ? '✓' : index + 1}</div>
      <div class="step-copy"><h3>${html(title)}</h3></div>
      ${open ? `<button type="button" data-activity="course-${index}" aria-label="${html(title)} · ${tr(label)}">${tr(label)}</button>`
        : `<span class="lesson-lock" role="img" aria-label="${tr('locked')}">🔒</span>`}
    </article>${!practice && index === current ? mixedCards() : ''}`;
  });
  const path = practice ? `<div class="path">${cards.join('') || `<p class="panel">${tr('emptyPractice')}</p>`}</div>`
    : Array.from({ length: Math.ceil(cards.length / 4) }, (_, index) => `
      <section class="unit" aria-labelledby="parallel-unit-${index}">
        <header class="banner"><div><h2 id="parallel-unit-${index}">${tr('unit', { number: index + 1 })}</h2></div></header>
        <div class="path">${cards.slice(index * 4, (index + 1) * 4).join('')}</div>
      </section>`).join('');
  main.innerHTML = `<header class="page-header"><h1>${practice ? tr('practice') : html(targetLanguages[code])}</h1></header>
    ${practice ? activityLanguagePicker(code) : courseActivities(code)}${path}`;
}

function render() {
  protectStreak();
  const today = new Date();
  const todayXp = state.days[dayKey(today)] ?? 0;
  const activeDays = Array.from({ length: 7 }, (_, offset) => {
    const date = new Date(today);
    date.setDate(date.getDate() - offset);
    return Boolean(state.days[dayKey(date)]);
  }).filter(Boolean).length;
  const code = targetLanguage();
  const completed = code === 'en' ? state.completed.length : parallelCourse.filter((_, index) => activityCount(parallelKey(code, index))).length;
  const totalLessons = code === 'en' ? lessons.length : parallelCourse.length;
  const avatar = Object.hasOwn(avatars, state.avatar) ? state.avatar : 'fox';
  const avatarIcon = avatars[avatar];
  const avatarName = tr(avatar);
  const streakCount = streak();
  const totalXp = Object.values(state.days).reduce((sum, xp) => sum + xp, 0);
  summary.innerHTML = `
    <button type="button" class="profile-card" data-edit-avatar aria-haspopup="dialog" aria-label="${tr('changeAvatar')} · ${avatarName}">
      <span class="avatar-icon" aria-hidden="true">${avatarIcon}</span><span><strong>${tr('avatar')}</strong><small>${avatarName} · ${tr('change')}</small></span>
    </button>
    <div class="course"><span aria-hidden="true">▦</span><div><strong>${html(targetLanguages[code])}</strong><small>${tr('courseProgress')}</small></div></div>
    <section class="panel"><span class="metric-icon" aria-hidden="true">⚡</span><h2>${tr('dailyGoal')}</h2>
    <p><strong>${todayXp} / ${dailyGoal} ${tr('points')}</strong></p>
    <progress value="${todayXp}" max="${dailyGoal}" aria-label="${tr('dailyXpGoal')}"></progress>
    <small>${todayXp >= dailyGoal ? tr('goalComplete') : tr('xpRule', { completion: completionXp, perAnswer: xpPerCorrectAnswer })}</small></section>
    <section class="panel"><h2>${tr('courseProgress')}</h2>
    <p>${tr('lessonCount', { completed, total: totalLessons })}</p>
    <progress value="${completed}" max="${totalLessons}" aria-label="${tr('completedLessons')}"></progress></section>
    <section class="panel streak"><span class="metric-icon" aria-hidden="true">🔥</span><div><h2>${tr('streakDays', { count: streakCount })}</h2><small>${tr('streakHint')}</small></div></section>`;

  if (view === 'missions') {
    renderMissions();
    return;
  }

  if (view === 'stats') {
    main.innerHTML = `<header class="page-header"><h1>${tr('stats')}</h1><p>${tr('progressSummary')}</p></header>
      <div class="stat-grid"><div class="panel"><strong>${totalXp}</strong><span>${tr('totalXp')}</span></div>
      <div class="panel"><strong>${completed} / ${totalLessons}</strong><span>${tr('completedLessons')}</span>
      <progress value="${completed}" max="${totalLessons}" aria-label="${tr('completedLessons')}"></progress></div>
      <div class="panel"><strong>${streakCount}</strong><span>${tr('streak')}</span></div>
      <div class="panel"><strong>${activeDays} / 7</strong><span>${tr('lastSevenDays')}</span>
      <progress value="${activeDays}" max="7" aria-label="${tr('lastSevenDays')}"></progress></div></div>`;
    return;
  }

  if (['religion', 'speaking', 'stories'].includes(view)) {
    renderActivityView();
    return;
  }

  const practice = view === 'practice';
  if (code !== 'en') {
    renderParallelPath(code, practice);
    return;
  }
  const courseControls = practice ? activityLanguagePicker(code) : courseActivities(code);
  const lessonHeading = practice ? 'h2' : 'h3';
  const current = activeLesson();
  const cards = lessons.map((lesson, index) => {
    const completed = state.completed.includes(index);
    const open = isLessonOpen(index);
    if (practice && !completed) return '';
    const label = completed ? 'repeat' : index === current ? 'start' : 'openActivity';
    return `<article class="step ${completed ? 'done' : open ? 'current' : 'locked'}">
      <div class="node" aria-hidden="true">${completed ? '✓' : lesson.icon}</div>
      <div class="step-copy"><${lessonHeading}>${courseText(lesson.title)}</${lessonHeading}><p>${courseText(lesson.description)}</p><small>${tr('difficulty', { level: lesson.difficulty })}</small></div>
      ${open
        ? `<button type="button" data-lesson="${index}" aria-label="${courseText(lesson.title)} · ${tr(label)}">${tr(label)}</button>`
        : `<span class="lesson-lock" role="img" aria-label="${tr('locked')}">🔒</span>`}
    </article>`;
  });
  const path = practice
    ? `<div class="path">${cards.join('') || `<p class="panel">${tr('emptyPractice')}</p>`}</div>`
    : units.map((unit, index) => {
      const unitCards = cards.slice(unit.start, units[index + 1]?.start ?? cards.length);
      if (current >= unit.start && current < unit.start + unitCards.length) {
        unitCards.splice(current - unit.start + 1, 0, mixedCards());
      }
      return `<section class="unit" aria-labelledby="unit-${index}">
        <header class="banner"><div><span>${tr('unit', { number: index + 1 })} · ${courseText(unit.difficulty)}</span><h2 id="unit-${index}">${courseText(unit.title)}</h2><p>${courseText(unit.description)}</p></div>
        ${!isLessonOpen(unit.start) ? `<button type="button" class="unit-jump" data-jump-unit="${index}" aria-label="${tr('jumpHere')} · ${courseText(unit.title)}">${tr('jumpHere')}</button>` : ''}
        ${index === 0 ? '<div class="banner-art" aria-hidden="true"><i>✧</i><b>Hi!</b><em>Aa</em><i>✦</i></div>' : ''}</header>
        <div class="path">${unitCards.join('')}</div>
      </section>`;
    }).join('');

  main.innerHTML = `
    <header class="page-header"><h1>${tr(practice ? 'practice' : 'learnTitle')}</h1>
    <p>${tr(practice ? 'practiceHint' : 'learnHint')}</p></header>
    ${courseControls}${path}`;
}

function normalize(value) {
  return value.trim().toLowerCase().replace(/[.!?,،؟]+$/u, '').replace(/[‘’]/gu, "'").replace(/\s+/gu, ' ');
}

async function playFeedback(correct) {
  if (!feedbackSound.checked || !window.AudioContext) return;
  try {
    feedbackAudio ??= new AudioContext();
    if (feedbackAudio.state !== 'running') await feedbackAudio.resume();
    if (!dialog.open || !feedbackSound.checked) return;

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

const choiceDistractors = [...new Set(lessons.flatMap(lesson =>
  lesson.questions.filter(question => !question.choices).map(({ answer }) => answer)))];

function withChoices(question) {
  if (question.choices || !question.prompt) return question;
  const sentence = /\s/u.test(question.answer);
  const alternatives = shuffle(choiceDistractors.filter(answer =>
    normalize(answer) !== normalize(question.answer) && /\s/u.test(answer) === sentence)).slice(0, 2);
  return { ...question, choices: shuffle([question.answer, ...alternatives]) };
}

function stopRecognition() {
  const recognition = activeRecognition;
  activeRecognition = undefined;
  recognition?.abort();
}

function spokenText(value) {
  return value.normalize('NFKC').toLowerCase().replace(/[\u064B-\u065F\u0670]/gu, '')
    .replace(/[^\p{L}\p{M}\p{N}]+/gu, ' ').trim();
}

function stopReading() {
  readSequence++;
  if (window.speechSynthesis?.speaking || window.speechSynthesis?.pending) window.speechSynthesis.cancel();
}

function readAloud(text, language) {
  const status = exercise.querySelector('#audio-status');
  const showAudioError = () => {
    status.hidden = false;
    status.textContent = t('audioUnavailable');
  };
  status.hidden = true;
  if (!audioAvailable()) {
    showAudioError();
    return;
  }

  const lang = speechLanguages[language] ?? language;
  const voices = speechSynthesis.getVoices();
  const matchesLanguage = voice => voice.lang.split(/[-_]/u)[0].toLowerCase() === language;
  const matchesLocale = voice => voice.lang.toLowerCase() === lang.toLowerCase();
  const matchingVoice = voices.find(voice => voice.localService && matchesLocale(voice))
    ?? voices.find(voice => voice.localService && matchesLanguage(voice));
  if (!matchingVoice && !Object.hasOwn(speechLanguages, language)) {
    showAudioError();
    return;
  }

  stopReading();
  const sequence = readSequence;
  const segments = typeof Intl.Segmenter === 'function'
    ? Array.from(new Intl.Segmenter(language, { granularity: 'sentence' }).segment(text), part => part.segment.trim()).filter(Boolean)
    : [text];
  function speak(index) {
    if (sequence !== readSequence || index >= segments.length) return;
    const speech = new SpeechSynthesisUtterance(segments[index]);
    speech.lang = lang;
    if (matchingVoice) speech.voice = matchingVoice;
    speech.onend = () => setTimeout(() => speak(index + 1), 0);
    speech.onerror = () => {
      if (sequence === readSequence) showAudioError();
    };
    try {
      speechSynthesis.speak(speech);
    } catch {
      showAudioError();
    }
  }
  speak(0);
}

function showSpeakingQuestion(question) {
  exercise.innerHTML = `
    <p class="exercise-label">${html(session.title)}</p>
    <h2 id="lesson-title" tabindex="-1">${tr('repeatSentence')}</h2>
    <p class="reading-passage" lang="${question.language}" dir="auto">${html(question.answer)}</p>
    <p id="audio-status" role="status" hidden></p>
    <div class="result-actions">
      <button class="audio" id="listen" type="button">🔊 ${tr('listen')}</button>
      <button class="primary" id="speak" type="button">${tr('startSpeaking')}</button>
    </div>
    <p id="speech-feedback" role="status"></p>
    <button class="primary" id="speech-next" type="button" hidden>${tr('continue')}</button>`;
  const feedback = exercise.querySelector('#speech-feedback');
  const record = exercise.querySelector('#speak');
  const listen = exercise.querySelector('#listen');
  const next = exercise.querySelector('#speech-next');
  listen.addEventListener('click', () => readAloud(question.audio, question.language));
  record.addEventListener('click', () => {
    stopReading();
    const recognition = new speechRecognition();
    recognition.lang = speechLanguages[question.language] ?? question.language;
    recognition.maxAlternatives = 3;
    activeRecognition = recognition;
    record.disabled = true;
    listen.disabled = true;
    next.hidden = true;
    next.textContent = t('continue');
    feedback.textContent = t('speechRecording');
    recognition.onresult = event => {
      if (activeRecognition !== recognition) return;
      const results = [...event.results[0]];
      const correct = results.some(({ transcript }) => spokenText(transcript) === spokenText(question.answer));
      feedback.textContent = correct ? t('speechCorrect') : t('speechRetry', { heard: results[0].transcript });
      if (correct) {
        session.correct++;
        next.hidden = false;
        next.focus();
      }
    };
    recognition.onerror = () => {
      if (activeRecognition !== recognition) return;
      feedback.textContent = t('speechUnavailable');
      next.hidden = false;
      next.textContent = t('skipSpeech');
    };
    recognition.onend = () => {
      if (activeRecognition !== recognition) return;
      activeRecognition = undefined;
      record.disabled = !next.hidden && next.textContent !== t('skipSpeech');
      listen.disabled = false;
      if (feedback.textContent === t('speechRecording')) feedback.textContent = t('speechNoResult');
    };
    try {
      recognition.start();
    } catch {
      recognition.onerror();
      recognition.onend();
    }
  });
  next.addEventListener('click', () => {
    stopRecognition();
    session.index++;
    if (session.index === session.questions.length) finishSession();
    else showQuestion();
  });
  exercise.querySelector('h2').focus();
}

function showQuestion() {
  dialog.scrollTop = 0;
  const question = session.questions[session.index];
  progress.max = session.questions.length;
  progress.value = session.index;
  position.textContent = `${session.index + 1} / ${session.questions.length}`;
  if (session.activity === 'speaking') {
    showSpeakingQuestion(question);
    return;
  }
  const localizedQuestion = question.plain ? {
    choices: question.choices, answer: question.answer, answerLang: question.language,
  } : locale.question(question);
  const instruction = question.instruction ?? (session.activity === 'round' && targetLanguage() !== 'en' ? 'writeInTarget' : null);
  exercise.innerHTML = `
    ${session.previousResult && session.index === 0 ? `<p role="status">${session.previousResult}</p>` : ''}
    <p class="exercise-label">${html(session.title)}</p>
    ${instruction ? `<p>${tr(instruction)}</p>` : ''}
    <h2 id="lesson-title" tabindex="-1">${questionPrompt(question)}</h2>
    ${question.clue ? `<p><bdi lang="${question.clueLanguage}">${html(question.clue)}</bdi></p>` : ''}
    ${session.passage ? `<p class="reading-passage" lang="${session.passageLanguage}" dir="auto">${html(session.passage)}</p>` : ''}
    ${session.story ? `<button class="audio" type="button" id="read-story">🔊 ${tr('readAloud')}</button>
      <p id="audio-status" role="status" hidden></p>` : ''}
    <form>
      <fieldset><legend class="sr-only">${tr('chooseAnswer')}</legend>
        ${localizedQuestion.choices.map((choice, index) => `<label class="choice"><input type="radio" name="answer" value="${index}" required> <bdi lang="${localizedQuestion.answerLang}">${html(choice)}</bdi></label>`).join('')}</fieldset>
      <p id="feedback" aria-live="polite" aria-atomic="true"><span class="feedback-icon" aria-hidden="true"></span><span class="feedback-text"></span></p>
      <button type="submit" class="primary">${tr(session.unit == null ? 'check' : 'submitAnswer')}</button>
    </form>`;

  exercise.querySelector('#read-story')?.addEventListener('click', () => readAloud(session.passage, session.passageLanguage));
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
      exercise.querySelector('.feedback-text').textContent = t('missingAnswer');
      exercise.querySelector('#answer')?.focus();
      return;
    }
    if (session.story) stopReading();
    const chosen = question.choices ? question.choices[Number(answer)] : answer;
    const correct = normalize(chosen ?? '') === normalize(question.answer);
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
    feedback.querySelector('.feedback-text').textContent = correct ? t('correct') : t('incorrect', { answer: `⁨${localizedQuestion.answer}⁩` });
    feedback.className = correct ? 'correct' : 'incorrect';
    void playFeedback(correct);
    for (const input of form.querySelectorAll('input')) input.disabled = true;
    const button = form.querySelector('button');
    button.textContent = t(session.activity === 'round' && session.index + 1 === session.questions.length ? 'nextRound' : 'continue');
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
    if (next) {
      state.unlockedThrough = Math.max(state.unlockedThrough ?? 0, next.start);
      state.selectedLessonStart = next.start;
    }
    saved = saveProgress();
  }

  exercise.innerHTML = `<div class="celebration">
    ${passed ? '<div class="confetti" aria-hidden="true">' + '<i></i>'.repeat(12) + '</div>' : ''}
    <h2 id="lesson-title" tabindex="-1">${tr(passed ? 'testPassed' : 'testFailed')}</h2>
    <p>${tr('testScore', { total: questions.length, correct, required })}</p>
    ${passed && next ? `<p class="goal-celebration">${tr('unitUnlocked', { unit: locale.courseText(next.title) })}</p>` : ''}
    ${!saved ? `<p>${tr('testUnsaved')}</p>` : ''}
    ${mistakes.length ? `<details class="test-review"><summary>${tr('reviewMistakes')}</summary><ul>${mistakes.map(question => `<li>${questionPrompt(question)} <bdi lang="${locale.question(question).answerLang}"><strong>${html(locale.question(question).answer)}</strong></bdi></li>`).join('')}</ul></details>` : ''}
    <div class="result-actions"><button class="quiet avatar-close" type="button" data-finish-close>${tr('close')}</button></div>
  </div>`;
  render();
  exercise.querySelector('h2').focus();
}

function nextLessonActivity({ activity, story, activityIndex }) {
  const next = activityIndex + 1;
  if (story) return next < multilingualStories[story].length ? `stories-${next}` : null;
  if (activity?.startsWith('religion-')) return next < religionTopics.length ? `religion-${next}` : null;
  if (activity?.startsWith('course-')) return next < parallelCourse.length ? `course-${next}` : 'round';
  return ['round', 'mixed', 'speaking'].includes(activity) ? activity : null;
}

function finishLesson() {
  protectStreak();
  const { lesson, correct, questions } = session;
  const accuracyXp = correct * xpPerCorrectAnswer;
  const boosted = spendPotion(state);
  const lessonXp = (completionXp + accuracyXp) * (boosted ? 2 : 1);
  const accuracy = Math.round(correct * 100 / questions.length);
  if (session.activity) {
    state.activityCounts ??= {};
    state.activityCounts[session.activityKey] = activityCount(session.activityKey) + 1;
  } else if (!state.completed.includes(lesson)) {
    state.completed.push(lesson);
  }
  const missionsFinished = settleMissionRewards(state);
  const rewardXp = missionsFinished * missionRewardXp;
  const today = dayKey();
  const previousXp = state.days[today] ?? 0;
  state.days[today] = previousXp + lessonXp + rewardXp;
  const previousDaily = state.dailyAnswers?.day === today ? state.dailyAnswers : null;
  const daily = { day: today, correct: (previousDaily?.correct ?? 0) + correct, rewards: { ...previousDaily?.rewards } };
  let dailyGems = 0;
  if (state.rewardedMissions >= missionTargets.length) {
    for (const [key, target, count] of dailyMissionGoals(today, daily.correct)) {
      if (count < target || Object.hasOwn(daily.rewards, key)) continue;
      const gems = 1 + Math.floor(Math.random() * 90);
      daily.rewards[key] = gems;
      dailyGems += gems;
    }
  }
  state.dailyAnswers = daily;
  if (dailyGems) state.gems = (state.gems ?? 0) + dailyGems;
  const reachedGoal = previousXp < dailyGoal && state.days[today] >= dailyGoal;
  const saved = saveProgress();
  if (session.activity === 'round' && saved && !missionsFinished && !dailyGems && !reachedGoal && !boosted) {
    const result = tr('courseContinued', { points: lessonXp, correct, total: questions.length });
    startActivity('round', result);
    return;
  }
  const nextActivity = nextLessonActivity(session);
  const nextLessons = view === 'learn' && !session.activity ? lessons.slice(lesson + 1, lesson + 1 + nextLessonCount)
    .map((next, offset) => ({ ...next, index: lesson + 1 + offset }))
    .filter(next => isLessonOpen(next.index))
    .sort((first, second) => first.difficulty - second.difficulty) : [];
  exercise.innerHTML = `<div class="celebration">
    <div class="confetti" aria-hidden="true">${'<i></i>'.repeat(12)}</div>
    <div class="celebration-icon" aria-hidden="true">🎉</div>
    <p class="exercise-label">+${lessonXp} ${tr('points')}</p><h2 id="lesson-title" tabindex="-1">${tr('lessonComplete')}</h2>
    <p>${tr('accuracy', { correct, total: questions.length, percent: accuracy })}</p>
    <p class="xp-breakdown">${tr('xpBreakdown', { completion: completionXp, bonus: accuracyXp })}</p>
    ${boosted ? `<p class="goal-celebration">🧪 ${tr('potionUsed')}</p>` : ''}
    ${missionsFinished ? `<div class="mission-earned">
      <p>💎 ${tr('missionRewardEarned', { xp: rewardXp, gems: missionsFinished * missionRewardGems, potions: missionsFinished })}</p>
      ${state.rewardedMissions < missionTargets.length ? `<p>${tr('missionUnlockNotice')}</p>` : ''}
    </div>` : ''}
    ${dailyGems ? `<p class="mission-earned">${tr('dailyMissions')} · 💎 +${dailyGems} ${tr('gems')}</p>` : ''}
    ${reachedGoal ? `<p class="goal-celebration">⚡ ${tr('goalReached')}</p>` : ''}
    ${saved ? '' : `<p>${tr('progressUnsaved')}</p>`}
    ${nextLessons.length ? `<h3 class="next-lessons-title">${tr('nextLessons')}</h3>
    <div class="next-lessons">${nextLessons.map(next => `
      <button type="button" data-next-lesson="${next.index}">
        <strong>${courseText(next.title)}</strong><span>${state.completed.includes(next.index) ? `${tr('repeat')} · ` : ''}${tr('difficulty', { level: next.difficulty })}</span>
      </button>`).join('')}</div>` : ''}
    <div class="result-actions"><button class="quiet avatar-close" type="button" data-finish-close>${tr('close')}</button>
    ${nextActivity ? `<button class="primary" type="button" data-next-activity="${nextActivity}">${tr(session.story ? 'nextStory' : 'nextRound')}</button>` : ''}</div></div>`;
  exercise.querySelector('h2').focus();
  render();
}

summary.addEventListener('click', event => {
  if (!event.target.closest('[data-edit-avatar]')) return;
  const chosen = Object.hasOwn(avatars, state.avatar) ? state.avatar : 'fox';
  avatarOptions.innerHTML = Object.entries(avatars).map(([key, icon]) => `
    <button type="button" data-avatar="${key}" aria-pressed="${key === chosen}">
      <span aria-hidden="true">${icon}</span>${tr(key)}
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
  showPlacement();
}

document.querySelector('nav').addEventListener('click', event => {
  const button = event.target.closest('[data-view]');
  if (!button) return;
  setView(button.dataset.view);
  main.focus();
});

function startSession(options) {
  session = { ...options, questions: options.questions.map(withChoices), index: 0, correct: 0, mistakes: [] };
  showQuestion();
  if (!dialog.open) dialog.showModal();
  exercise.querySelector('h2').focus();
}

function startLesson(lesson) {
  if (!isLessonOpen(lesson)) return;
  startSession({ lesson, title: locale.courseText(lessons[lesson].title), questions: lessons[lesson].questions });
}

function startActivity(activity, previousResult) {
  const code = targetLanguage();
  if (['round', 'mixed', 'speaking'].includes(activity)) {
    if (activity === 'speaking' && (!audioAvailable() || !speechRecognition)) return;
    const activityKey = `${activity}-${code}`;
    const count = activityCount(activityKey);
    const level = code === 'en' ? Math.floor(count / 2) : count;
    const title = t(code !== 'en' && count >= structuredLessonCount(code) ? 'reviewCourse' : 'practiceRound', { number: count + 1 });
    const questions = activity === 'speaking'
      ? speakingQuestions(code)
      : languageQuestions(code, activity === 'mixed' ? level + 1 : level, locale.code);
    startSession({ activity, activityKey, previousResult, title: `${targetLanguages[code]} · ${title}`, questions });
    return;
  }

  const [kind, number] = activity.split('-');
  const activityIndex = Number(number);
  if (kind === 'course') {
    if (code === 'en' || !isParallelLessonOpen(code, activityIndex)) return;
    startSession({
      activity, activityIndex, activityKey: parallelKey(code, activityIndex),
      title: parallelTitle(activityIndex, locale.code), questions: parallelQuestions(activityIndex, code, locale.code),
    });
    return;
  }
  const story = kind === 'stories' ? code : null;
  const entry = (story ? multilingualStories[story] : religionTopics)[activityIndex];
  if (!entry || activityIndex > (story ? storyProgress(story) : religionProgress())) return;
  const index = locale.code === 'tr' ? 0 : 1;
  const language = story ?? (index === 1 ? 'en' : 'tr');
  const text = value => Array.isArray(value) ? value[index] : value;
  const questions = entry.items.map(([prompt, answer, ...alternatives]) =>
    activityQuestion(text(prompt), text(answer), alternatives.map(text), language));
  startSession({
    activity, activityIndex, story, activityKey: story ? storyKey(story, activityIndex) : activity,
    title: text(entry.title), questions, passage: text(entry.passage), passageLanguage: language,
  });
}

main.addEventListener('change', event => {
  if (event.target.id !== 'target-language' || !Object.hasOwn(targetLanguages, event.target.value)) return;
  state.targetLanguage = event.target.value;
  saveProgress();
  render();
  main.querySelector('#target-language').focus();
  showPlacement();
});

main.addEventListener('click', event => {
  const activity = event.target.closest('[data-activity]');
  if (activity) {
    startActivity(activity.dataset.activity);
    return;
  }
  if (event.target.closest('[data-buy-freeze]')) {
    if ((state.gems ?? 0) < freezePrice) return;
    protectStreak();
    state.gems -= freezePrice;
    state.freezes = (state.freezes ?? 0) + 1;
    saveProgress();
    render();
    const button = main.querySelector('[data-buy-freeze]:enabled');
    (button ?? main).focus();
    return;
  }
  const lessonButton = event.target.closest('[data-lesson]');
  if (lessonButton) {
    startLesson(Number(lessonButton.dataset.lesson));
    return;
  }
  const jumpButton = event.target.closest('[data-jump-unit]');
  if (!jumpButton) return;
  const jumpUnit = Number(jumpButton.dataset.jumpUnit);
  const unit = jumpUnit - 1;
  startSession({ unit, jumpUnit, title: `${locale.courseText(units[unit].title)} · ${t('unitTest')}`, questions: testQuestions(unit) });
});

exercise.addEventListener('click', event => {
  if (event.target.closest('[data-finish-close]')) dialog.close();
  const activity = event.target.closest('[data-next-activity]');
  if (activity) {
    startActivity(activity.dataset.nextActivity);
    return;
  }
  const next = event.target.closest('[data-next-lesson]');
  if (!next) return;
  if (view !== 'learn') setView('learn');
  startLesson(Number(next.dataset.nextLesson));
});

document.querySelector('#close').addEventListener('click', () => dialog.close());
dialog.addEventListener('close', () => {
  if (dialog.open) return;
  stopRecognition();
  stopReading();
  const selector = session.activity
    ? `[data-activity="${session.activity}"]`
    : session.jumpUnit != null
    ? `[data-jump-unit="${session.jumpUnit}"], [data-lesson="${units[session.jumpUnit].start}"]`
    : `[data-lesson="${session.lesson}"]`;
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
  const code = targetLanguage();
  const next = code === 'en' ? activeLesson() : parallelCourse.findIndex((_, index) => !activityCount(parallelKey(code, index)));
  const selector = next < 0 ? '[data-activity="round"]'
    : code === 'en' ? `[data-lesson="${next}"]` : `[data-activity="course-${next}"]`;
  const target = main.querySelector(selector);
  if (!target) return;
  target.focus({ preventScroll: true });
  target.scrollIntoView({ block: 'center', behavior: motionPreference.matches ? 'instant' : 'smooth' });
});

function searchKey(value) {
  return value.trim().toLowerCase().normalize('NFKD').replace(/\p{M}/gu, '');
}

function renderLanguages() {
  const query = searchKey(languageSearch.value);
  const localizedNames = new Intl.DisplayNames([locale.code], { type: 'language' });
  const matches = languages.filter(({ code, name, englishName }) =>
    [code, name, englishName, localizedNames.of(code)].some(value => searchKey(value).includes(query)));
  languageList.innerHTML = matches.map(({ code, name, englishName, bundled }) => `
    <li><button type="button" data-language="${code}" aria-pressed="${code === locale.code}">
      <span><bdi lang="${code}">${html(name)}</bdi>
      ${name !== englishName ? `<small lang="en">${html(englishName)}</small>` : ''}</span>
      ${code === locale.code ? `<small>${tr('languageCurrent')}</small>` :
        bundled ? '' : `<small>${tr('languageBrowser')}</small>`}
    </button></li>`).join('') || `<li class="language-empty">${tr('languageEmpty')}</li>`;
}

function showLanguageStatus(key) {
  languageStatus.hidden = !key;
  languageStatus.textContent = key ? t(key) : '';
}

function openLanguageDialog() {
  languageSearch.value = '';
  showLanguageStatus();
  renderLanguages();
  languageDialog.showModal();
}

languageButton.addEventListener('click', () => {
  openLanguageDialog();
  languageSearch.focus();
});
languageSearch.addEventListener('input', renderLanguages);
languageDialog.addEventListener('close', () => {
  pendingLanguage?.abort();
  pendingLanguage = undefined;
  languageSearch.disabled = false;
  languageList.inert = false;
  languageButton.focus();
  showPlacement();
});
languageList.addEventListener('click', async event => {
  const option = event.target.closest('[data-language]');
  if (!option || pendingLanguage) return;
  const request = new AbortController();
  pendingLanguage = request;
  languageSearch.disabled = true;
  languageList.inert = true;
  showLanguageStatus('languageLoading');

  try {
    const selected = await chooseLanguage(option.dataset.language, request.signal);
    if (request.signal.aborted || !languageDialog.open) return;
    locale = selected;
    applyLanguage();
    updateShareUrl();
    languageDialog.close();
  } catch {
    if (!request.signal.aborted) showLanguageStatus('languageUnavailable');
  } finally {
    if (pendingLanguage === request) {
      pendingLanguage = undefined;
      languageSearch.disabled = false;
      languageList.inert = false;
      if (languageDialog.open) option.focus();
    }
  }
});

function showPlacement() {
  if (view !== 'learn' || targetLanguage() !== 'en' || state.englishLevel != null
    || state.completed.length || state.passedTests?.length || languageDialog.open || placementDialog.open) return;
  placementDialog.showModal();
}

placementDialog.addEventListener('cancel', event => event.preventDefault());
placementDialog.addEventListener('click', event => {
  const button = event.target.closest('[data-english-level]');
  if (!button) return;
  const level = Number(button.dataset.englishLevel);
  const unit = units[level];
  if (!unit) return;
  state.englishLevel = level;
  state.unlockedThrough = Math.max(state.unlockedThrough ?? 0, unit.start);
  state.selectedLessonStart = unit.start;
  saveProgress();
  placementDialog.close();
  render();
  main.querySelector(`[data-lesson="${unit.start}"]`)?.focus();
});

function refreshAtMidnight() {
  const midnight = new Date();
  midnight.setHours(24, 0, 0, 0);
  setTimeout(() => {
    render();
    refreshAtMidnight();
  }, midnight.getTime() - Date.now());
}

updateBackToTop();
applyLanguage();
preserveShareUrlOnBrandLink();
if (initial.needsSelection) openLanguageDialog();
else showPlacement();
refreshAtMidnight();

if ('serviceWorker' in navigator && /^https?:$/u.test(location.protocol)) {
  navigator.serviceWorker.register('./service-worker.js').catch(() => {});
}
