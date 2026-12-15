import { chooseLanguage, initialLanguage, languageOptions } from './i18n.js';
import { activityQuestion, languageQuestions, religionTopics, shuffle, speakingQuestions, speechLanguages, targetLanguages, readyTargetLanguages } from './activities.js';
import { lessons, units } from './lessons.js';
import { countCompletedLessons, missionRewardGems, missionRewardXp, missionTargets, settleMissionRewards, spendPotion } from './missions.js';
import { parallelCourse, parallelCourseUnits, parallelQuestions, parallelSpeakingQuestions, parallelTestQuestions, parallelTitle, parallelUnitSize } from './course-path.js';
import { multilingualStories, storyOrder } from './multilingual-stories.js';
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


let onlineUser=null, onlineDB=null, onlineAPI=null, onlineError='', onlineBusy=false;
const config={apiKey:'AIzaSyCuUNn-7gw93uQSY9NENPRkJCaEBs24Lm4',authDomain:'uygurlingo.firebaseapp.com',projectId:'uygurlingo',storageBucket:'uygurlingo.firebasestorage.app',messagingSenderId:'225050473199',appId:'1:225050473199:web:2c0dcd7f61abc02db3211a'};
const refreshSocial=()=>{if(view==='friends'||view==='leagues')render();};
(async()=>{try{const base='https://www.gstatic.com/firebasejs/11.10.0/';const [a,b,c]=await Promise.all([import(base+'firebase-app.js'),import(base+'firebase-auth.js'),import(base+'firebase-firestore.js')]);const app=a.initializeApp(config);onlineDB=c.getFirestore(app);const auth=b.getAuth(app);onlineAPI={...b,...c,auth};b.onAuthStateChanged(auth,u=>{onlineUser=u;refreshSocial();});}catch(e){onlineError="Şu anda liglere bağlanılamıyor.";refreshSocial();}})();
function onlinePanel(){return `<section class="panel" id="online-panel"><h2>RobotLingo Online</h2><p id="online-status" role="status">${html(onlineError)}</p>${!onlineUser?`<form id="online-login"><input name="email" type="email" placeholder="E-posta" required><input name="password" type="password" minlength="6" placeholder="Şifre" required><button name="action" value="login">Giriş yap</button> <button name="action" value="signup">Hesap oluştur</button></form>`:`<form id="online-profile"><input name="name" maxlength="40" required placeholder="Görünen ad"><button>Profili kaydet</button></form><button data-online-logout>Çıkış yap</button><h3>Kullanıcılar ve arkadaşlar</h3><input id="online-search" placeholder="İsim ara"><div id="online-users"></div><h3>Arkadaş istekleri</h3><div id="online-requests"></div>`}</section>`;}
async function loadOnline(){if(!onlineUser||!onlineAPI)return;const p=document.querySelector('#online-panel');if(!p)return;const u=onlineUser.uid,F=onlineAPI,D=onlineDB;try{const [users,out,inc]=await Promise.all([F.getDocs(F.collection(D,'profiles')),F.getDocs(F.query(F.collection(D,'friendRequests'),F.where('from','==',u))),F.getDocs(F.query(F.collection(D,'friendRequests'),F.where('to','==',u)))]);if(!p.isConnected)return;const all=users.docs.map(x=>({id:x.id,...x.data()})), requests=[...out.docs,...inc.docs].map(x=>({id:x.id,...x.data()}));const me=all.find(x=>x.id===u);if(me)p.querySelector('[name=name]').value=me.name;const draw=()=>{const q=p.querySelector('#online-search').value.toLocaleLowerCase();p.querySelector('#online-users').innerHTML=all.filter(x=>x.id!==u&&x.name.toLocaleLowerCase().includes(q)).map(x=>{const r=requests.find(r=>r.from===x.id||r.to===x.id);return `<p>${html(x.name)} ${r? (r.status==='accepted'?'· Arkadaş':'· İstek bekliyor'):`<button data-online-add="${html(x.id)}">Arkadaş ekle</button>`}</p>`;}).join('')||'Kullanıcı bulunamadı.';};draw();p.querySelector('#online-search').oninput=draw;p.querySelector('#online-requests').innerHTML=requests.filter(r=>r.to===u&&r.status==='pending').map(r=>`<p>${html(all.find(x=>x.id===r.from)?.name||'Kullanıcı')} <button data-online-accept="${html(r.id)}">Kabul et</button></p>`).join('')||'Bekleyen istek yok.';}catch(e){p.querySelector('#online-status').textContent="Bağlantı kurulamadı.";}}
main.addEventListener('submit',async e=>{if(!['online-login','online-profile'].includes(e.target.id))return;e.preventDefault();if(!onlineAPI)return;const F=onlineAPI,d=new FormData(e.target);try{if(e.target.id==='online-login'){const fn=e.submitter?.value==='signup'?F.createUserWithEmailAndPassword:F.signInWithEmailAndPassword;await fn(F.auth,d.get('email'),d.get('password'));}else{await F.setDoc(F.doc(onlineDB,'profiles',onlineUser.uid),{name:d.get('name').trim()});await loadOnline();}}catch(err){const s=document.querySelector('#online-status');if(s)s.textContent="İşlem tamamlanamadı.";}});
main.addEventListener('click',async e=>{const b=e.target.closest('[data-online-add],[data-online-accept],[data-online-logout]');if(!b||!onlineAPI||!onlineUser)return;const F=onlineAPI,u=onlineUser.uid;try{if(b.hasAttribute('data-online-logout'))await F.signOut(F.auth);else if(b.dataset.onlineAdd){const to=b.dataset.onlineAdd;await F.setDoc(F.doc(onlineDB,'friendRequests',u+'_'+to),{from:u,to,status:'pending'});}else await F.updateDoc(F.doc(onlineDB,'friendRequests',b.dataset.onlineAccept),{status:'accepted'});await loadOnline();}catch(err){const s=document.querySelector('#online-status');if(s)s.textContent="İşlem tamamlanamadı.";}});

const leagueNames = ['Bronz','Gümüş','Altın','Safir','Yakut','Zümrüt','Ametist','İnci','Obsidyen','Elmas'];
const leagueEnglish = ['Bronze','Silver','Gold','Sapphire','Ruby','Emerald','Amethyst','Pearl','Obsidian','Diamond'];
function socialText(trText,enText){return locale.code==='tr'?trText:enText;}
function editName(){const name=prompt(socialText('Görünen kullanıcı adın (gerçek ad gerekmez)','Display name (real name not required)'),state.displayName||'');if(name?.trim()){state.displayName=name.trim().slice(0,40);saveProgress();render();}}
function weeklyPoints(){const d=new Date();d.setHours(0,0,0,0);d.setDate(d.getDate()-(d.getDay()+6)%7);return Object.entries(state.days).filter(([k])=>k>=dayKey(d)).reduce((n,[,v])=>n+Number(v||0),0);}
const leagueColors=['#b87948','#a5b4c4','#e8bc36','#397ee5','#d74463','#28aa78','#9860cf','#e3cfdc','#49465c','#65c9ed'];
const leagueShapes=['32,5 56,16 53,43 32,59 11,43 8,16','32,4 58,20 48,53 16,53 6,20','32,3 58,17 58,43 32,59 6,43 6,17','32,3 59,24 32,59 5,24','32,7 53,5 60,25 32,58 4,25 11,5','17,5 47,5 59,17 59,47 47,59 17,59 5,47 5,17','32,3 55,16 59,39 32,60 5,39 9,16','32,3 48,8 59,24 59,40 48,56 32,61 16,56 5,40 5,24 16,8','32,3 58,18 49,55 15,55 6,18','15,5 49,5 61,23 32,60 3,23'];
function leagueBadge(i){return `<svg viewBox="0 0 64 64" aria-hidden="true"><polygon points="${leagueShapes[i]}" fill="${leagueColors[i]}" stroke="#ffffff88" stroke-width="2"/><path d="M32 8 L16 24 L32 53 L48 24 Z" fill="#ffffff35"/><path d="M8 24 H56 M32 8 V53" stroke="#ffffff55" stroke-width="2"/></svg>`;}
function leagueStrip(names,current){return `<div class="league-strip" aria-label="${socialText('Lig sırası','League order')}">${Array.from({length:19},(_,slot)=>{const i=slot+current-9;return i<0||i>=names.length?'<div class="league-slot" aria-hidden="true"></div>':`<div class="league-slot ${i===current?'league-current':''}" ${i===current?'aria-current="true"':''}>${leagueBadge(i)}<span>${html(names[i])}</span></div>`;}).join('')}</div>`;}
function renderSocial(){renderSocialLocal();main.insertAdjacentHTML("afterbegin",onlinePanel());loadOnline();}
function renderSocialLocal(){const names=locale.code==='tr'?leagueNames:leagueEnglish;const label=socialText('Lig puanları şimdilik bu cihazda saklanır.','League points are currently stored on this device.');const name=html(state.displayName||socialText('Sen','You'));if(view==='leagues'){main.innerHTML=`<header class="page-header"><h1>${socialText('Ligler','Leagues')}</h1><p>${html(label)}</p></header><section class="panel">${leagueStrip(names,0)}<h2 style="text-align:center">${names[0]}</h2><p>${socialText('Bu haftaki kişisel puanın','Your weekly points')}</p><div class="league-ranking"><div class="league-rank" style="font-size:12px;opacity:.7"><span>#</span><strong>${socialText('Kullanıcı','User')}</strong><span>${socialText('Puan','Points')}</span></div><div class="league-rank"><span>—</span><strong>👤 ${name}</strong><span>${weeklyPoints()} ${socialText('puan','points')}</span></div></div><small>${socialText('Çevrim içi yarışma ve lig geçişleri bağlantı kurulunca etkinleşir.','Online competition and promotion require a connection.')}</small></section>`;}else{main.innerHTML=`<header class="page-header"><h1>${socialText('Arkadaşlar','Friends')}</h1><p>${html(label)}</p></header><section class="panel"><h2>${socialText('Profilim','My profile')}</h2><p>${name} · ${weeklyPoints()} ${socialText('haftalık puan','weekly points')}</p><button data-social-name>${socialText('Adı değiştir','Change name')}</button></section><section class="panel"><h2>${socialText('Kullanıcılar','Users')}</h2><input disabled placeholder="${socialText('Kullanıcı adı ara','Search users')}"><p>${socialText('Arkadaş eklemek için çevrim içi bağlantı gerekli.','Connect online to add friends.')}</p></section><section class="panel"><h2>${socialText('Arkadaş görevi','Friend quest')}</h2><p>${socialText('Birlikte 10 ders tamamla. Ödül: mücevher ve puan iksiri.','Complete 10 lessons together. Reward: gems and point potion.')}</p><progress value="0" max="10"></progress><p>0 / 10 · ${socialText('Bağlantı bekleniyor','Awaiting connection')}</p></section>`;}}
main.addEventListener('click',e=>{if(e.target.closest('[data-social-name]'))editName();});
new MutationObserver(()=>{const strip=main.querySelector('.league-strip');if(strip&&!strip.dataset.centered){strip.dataset.centered='1';const active=strip.querySelector('.league-current');strip.scrollLeft=active.getBoundingClientRect().left-strip.getBoundingClientRect().left+strip.scrollLeft-(strip.clientWidth-active.clientWidth)/2;}}).observe(main,{childList:true});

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
  if (state.completed.includes(index) || index <= courseStart('en')) return true;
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
  return currentLesson('en');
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

function grantPotion() {
  state.potionBag ??= [];
  state.potionBag.push({multiplier:[1.5,2,3][Math.floor(Math.random()*3)], minutes:15+Math.floor(Math.random()*16)});
}
function bonusPanel() {
  const bag=state.potionBag ?? [];
  return `<section class="panel"><h2>🧪 Puan iksirleri</h2>${bag.map((p,i)=>`<button class="primary" data-potion="${i}" ${state.activePotion?.until>Date.now()?'disabled':''}>${p.multiplier}× · ${p.minutes} dk · Başlat</button>`).join('') || 'Henüz iksir yok'}<p id="potion-clock"></p><h2>🎁 Seri sandıkları</h2>${(state.chests??[]).map((n,i)=>`<button class="primary" data-chest="${i}">🔥 ${n} gün · Sandığı aç</button>`).join('') || 'Her 10 günde bir sandık'}</section>`;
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
  main.innerHTML = heading + renderDailyMissions() + bonusPanel() + shop;
}

function dailyMissionGoals(today, correct) {
  const points = state.days[today] ?? 0;
  return [
    ['dailyMissionPoints', 30 + (Number(today.replaceAll('-', '')) % 5) * 10, points],
    ['dailyMissionStreak', 1, Number(points > 0)],
    ['dailyMissionCorrect', 5 + (Number(today.replaceAll('-', '')) % 4) * 5, correct],
  ];
}

function renderDailyMissions() {
  const today = dayKey();
  const daily = state.dailyAnswers?.day === today ? state.dailyAnswers : null;
  const goals = dailyMissionGoals(today, daily?.correct ?? 0);
  return `<section class="daily-missions" aria-labelledby="daily-missions-title">
    <h2 id="daily-missions-title">${tr('dailyMissions')}</h2><div class="daily-chest">${goals.every(([,target,count])=>count>=target)?"🎁 ✓":"🔒 🎁"}</div>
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
  return readyTargetLanguages.has(state.targetLanguage) ? state.targetLanguage : 'en';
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
      `<option value="${id}" ${code === id ? 'selected' : ''} ${readyTargetLanguages.has(id) ? '' : 'disabled'}>${html(name)}${readyTargetLanguages.has(id) ? '' : ' · ' + (locale.code === 'tr' ? 'Yakında' : 'Coming soon')}</option>`).join('')}
    </select></label>`;
}

function audioAvailable() {
  return Boolean(window.speechSynthesis && window.SpeechSynthesisUtterance);
}

function religionProgress() {
  return Math.min(religionTopics.length - 1, 1 + religionTopics.findLastIndex((_, index) => activityCount(`religion-${index}`) > 0));
}

function storyKey(code, index) {
  const map = [8,9,10,11,12,13,14,15,...storyOrder.slice(0,4),16,17,18,19,...storyOrder.slice(4),20,21,22,23];
  const original = (code === 'en' || code === 'tr' ? map[index] : storyOrder[index]) ?? index;
  return code === 'en' ? `stories-${original}` : `stories-${code}-${original}`;
}

function storyProgress(code) {
  const stories = multilingualStories[code] ?? [];
  let completed = 0;
  while (completed < stories.length && activityCount(storyKey(code, completed)) > 0) completed++;
  const lesson = currentLesson(code);
  const unit = Math.floor((lesson < 0 ? courseLessons(code).length - 1 : lesson) / 4);
  const limit = (code === 'en' || code === 'tr') ? [3,7,15,23][Math.min(3,unit)] : 4 * (unit + 1) - 1;
  return Math.min(stories.length - 1, limit, 4 * (Math.floor(completed / 4) + 1) - 1);
}

function parallelKey(code, index) {
  return `course-${code}-${index}`;
}

function parallelTestPasses(code) {
  return state.parallelProgress?.[code]?.passedTests ?? [];
}

function courseStart(code) {
  return code === 'en' ? Math.max(state.selectedLessonStart ?? 0,state.unlockedThrough ?? 0,...(state.passedTests??[]).map(i=>units[i+1]?.start??0)) :
    state.parallelProgress?.[code]?.selectedLessonStart ?? 0;
}

function isParallelLessonOpen(code, index) {
  if (!parallelCourse[index]) return false;
  if (index === 0 || lessonCompleted(code, index) || index === courseStart(code)) return true;
  const unitIndex = Math.floor(index / parallelUnitSize);
  const start = unitIndex * parallelUnitSize;
  if (index !== start) return lessonCompleted(code, index - 1);
  if (parallelTestPasses(code).includes(unitIndex - 1)) return true;
  return parallelCourse.slice(start - parallelUnitSize, start)
    .every((_, offset) => lessonCompleted(code, start - parallelUnitSize + offset));
}

function courseLessons(code) {
  return code === 'en' ? lessons : parallelCourse;
}

function lessonCompleted(code, index) {
  return index < courseStart(code) || (code === 'en' ? state.completed.includes(index) : activityCount(parallelKey(code, index)) > 0);
}

function courseLessonOpen(code, index) {
  return code === 'en' ? isLessonOpen(index) : isParallelLessonOpen(code, index);
}

function currentLesson(code) {
  const start = courseStart(code);
  return courseLessons(code).findIndex((_, index) =>
    index >= start && courseLessonOpen(code, index) && !lessonCompleted(code, index));
}

function studyTopics(code, rotation) {
  const start = courseStart(code);
  const open = courseLessons(code).flatMap((_, index) =>
    lessonCompleted(code, index) || index >= start && courseLessonOpen(code, index) ? [index] : []);
  if (!open.length) return [start];
  const offset = rotation % open.length;
  const rotated = [...open.slice(offset), ...open.slice(0, offset)];
  const accuracy = index => state.topicResults?.[code]?.[index] ?? 1;
  return rotated.sort((first, second) => {
    const a = accuracy(first);
    const b = accuracy(second);
    return (a < .8 ? a : 1) - (b < .8 ? b : 1);
  });
}

function reviewQuestions(code, rotation, mixed) {
  const topics = studyTopics(code, rotation).slice(0, 3);
  const count = 15;
  const needsPractice = (state.topicResults?.[code]?.[topics[0]] ?? 1) < .8;
  const priority = needsPractice && topics.length > 1 ? 3 : 0;
  const remaining = count - priority;
  const questions = topics.flatMap((topic, index) => {
    const length = Math.floor(remaining / topics.length) + Number(index < remaining % topics.length) + (index === 0 ? priority : 0);
    const source = code === 'en' ? lessons[topic].questions : parallelQuestions(topic, code, locale.code);
    return shuffle(source).slice(0, length).map(question => ({ ...question, reviewTopic: topic }));
  });
  if (mixed) {
    const seen = new Set(questions.map(question => question.prompt));
    const extras = languageQuestions(code, rotation, locale.code).filter(question => !seen.has(question.prompt)).slice(0, 3);
    return shuffle([...questions.slice(0, count - extras.length), ...extras]);
  }
  return shuffle(questions);
}

function updateTopicResults() {
  const { code, lesson, activity, activityIndex, correct, questions, reviewResults } = session;
  const index = activity?.startsWith('course-') ? activityIndex : lesson;
  if (index != null) reviewResults[index] = { correct, total: questions.length };
  if (!Object.keys(reviewResults).length) return;
  const results = state.topicResults ??= {};
  const scores = results[code] ??= {};
  for (const [topic, result] of Object.entries(reviewResults)) {
    scores[topic] = result.correct / result.total;
  }
}

function mixedCards() {
  return activityCard({ id: 'mixed', title: t('mixedPractice'), icon: '◈', label: 'repeat' }) +
    activityCard({ id: 'speaking', title: t('speaking'), icon: '◉', label: 'repeat', disabled: !audioAvailable() || !speechRecognition });
}

function renderActivityView() {
  const code = targetLanguage();
  const index = locale.code === 'tr' ? 0 : 1;
  const story = view === 'stories';
  const speaking = view === 'speaking';
  const enabled = audioAvailable() && Boolean(speechRecognition);
  const topics = story
    ? (multilingualStories[code] ?? []).slice(0, storyProgress(code) + 1)
    : religionTopics;
  const contents = speaking
    ? activityLanguagePicker(code) + activityCard({
      id: 'speaking', title: targetLanguages[code], icon: '◉', disabled: !enabled,
    }) + (enabled ? '' : `<p class="panel">${tr('speechUnavailable')}</p>`)
    : (story ? activityLanguagePicker(code) : '') + `<div class="path">${topics.map((entry, number) => {
      const completed = activityCount(story ? storyKey(code, number) : `religion-${number}`);
      if (!story && !completed && number !== religionProgress()) return `<article class="step locked"><div class="node" aria-hidden="true">☾</div><div class="step-copy"><h2>${html(entry.title[index])}</h2></div><span class="lesson-lock" role="img" aria-label="${tr('locked')}">🔒</span></article>`;
      return activityCard({
        id: `${view}-${number}`, title: story ? entry.title : entry.title[index], icon: completed ? '✓' : story ? '▤' : '☾',
        description: story ? ({tr:['Kolay','Orta','Zor','Çok zor'],en:['Easy','Medium','Hard','Very hard'],ug:['ئاسان','ئوتتۇرا','قىيىن','بەك قىيىن'],ar:['سهل','متوسط','صعب','صعب جدًا']}[locale.code] ?? ['Easy','Medium','Hard','Very hard'])[Math.min(3, (code === "en" || code === "tr") ? (number < 4 ? 0 : number < 8 ? 1 : number < 16 ? 2 : 3) : Math.floor(number / 4))] : undefined,
        label: completed ? 'repeat' : story ? 'readStory' : 'start',
      });
    }).join('')}</div>`;
  const hint = { speaking: 'speakingHint', religion: 'religionHint', stories: 'storyHint' }[view];
  main.innerHTML = `<header class="page-header"><h1>${tr(view)}</h1><p>${tr(hint)}</p></header>${contents}`;
}

function courseActivities(code) {
  return activityLanguagePicker(code);
}

function displayedUnits(code) {
  return code === 'en' ? units.map(unit => ({
    ...unit, title: locale.courseText(unit.title), description: locale.courseText(unit.description),
    difficulty: locale.courseText(unit.difficulty),
  })) : parallelCourseUnits(locale.code);
}

function unitHeader({ title, description, difficulty }, index, locked, art = '') {
  return `<header class="banner"><div>
    <span>${tr('unit', { number: index + 1 })}${difficulty ? ` · ${html(difficulty)}` : ''}</span>
    <h2 id="unit-${index}">${html(title)}</h2><p>${html(description)}</p></div>
    ${locked ? `<button type="button" class="unit-jump" data-jump-unit="${index}" aria-label="${tr('jumpHere')} · ${html(title)}">${tr('jumpHere')}</button>` : ''}
    ${art}</header>`;
}

function renderParallelPath(code, practice) {
  const current = currentLesson(code);
  const cards = parallelCourse.map((_, index) => {
    const done = lessonCompleted(code, index);
    if (practice && !done) return '';
    const open = done || index === current;
    const title = ( ["en","tr","ug","ar"].includes(code) ? parallelTitle(index, locale.code) : `${locale.code === "tr" ? "Başlangıç alıştırması" : "Starter practice"} ${index+1}` );
    const label = done ? 'repeat' : 'start';
    return `<article class="step ${done ? 'done' : open ? 'current' : 'locked'}">
      <div class="node" aria-hidden="true">${done ? '✓' : index + 1}</div>
      <div class="step-copy"><h3>${html(title)}</h3><small>${tr('difficulty', { level: index + 1 })}</small></div>
      ${open ? `<button type="button" data-activity="course-${index}" aria-label="${html(title)} · ${tr(label)}">${tr(label)}</button>`
        : `<span class="lesson-lock" role="img" aria-label="${tr('locked')}">🔒</span>`}
    </article>${!practice && index === current ? mixedCards() : ''}`;
  });
  const path = practice ? `<div class="path">${cards.join('') || `<p class="panel">${tr('emptyPractice')}</p>`}</div>`
    : displayedUnits(code).map((unit, index) => `
      <section class="unit" aria-labelledby="unit-${index}">
        ${unitHeader(unit, index, !courseLessonOpen(code, unit.start))}
        <div class="path">${cards.slice(unit.start, unit.start + parallelUnitSize).join('')}</div>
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
    <button type="button" class="profile-card" data-edit-name><strong>${html(state.displayName || (locale.code==='tr'?'Adını belirle':'Set your name'))}</strong></button>
    <div class="course"><span aria-hidden="true">▦</span><div><strong>${html(targetLanguages[code])}</strong><small>${tr('courseProgress')}</small></div></div>
    <section class="panel"><span class="metric-icon" aria-hidden="true">⚡</span><h2>${tr('dailyGoal')}</h2>
    <p><strong>${todayXp} / ${dailyGoal} ${tr('points')}</strong></p>
    <progress value="${todayXp}" max="${dailyGoal}" aria-label="${tr('dailyXpGoal')}"></progress>
    <small>${todayXp >= dailyGoal ? tr('goalComplete') : tr('xpRule', { completion: completionXp, perAnswer: xpPerCorrectAnswer })}</small></section>
    <section class="panel"><h2>${tr('courseProgress')}</h2>
    <p>${tr('lessonCount', { completed, total: totalLessons })}</p>
    <progress value="${completed}" max="${totalLessons}" aria-label="${tr('completedLessons')}"></progress></section>
    <section class="panel streak"><span class="metric-icon" aria-hidden="true">🔥</span><div><h2>${tr('streakDays', { count: streakCount })}</h2><small>${tr('streakHint')}</small></div></section>`;

  if (view === 'leagues' || view === 'friends') { renderSocial(); return; }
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
    const completed = lessonCompleted(code, index);
    const open = completed || index === current;
    if (practice && !completed) return '';
    const label = completed ? 'repeat' : 'start';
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
    : displayedUnits(code).map((unit, index) => {
      const unitCards = cards.slice(unit.start, units[index + 1]?.start ?? cards.length);
      if (current >= unit.start && current < unit.start + unitCards.length) {
        /* additional practice is available separately */
      }
      const art = index === 0 ? '<div class="banner-art" aria-hidden="true"><i>✧</i><b>Hi!</b><em>Aa</em><i>✦</i></div>' : '';
      return `<section class="unit" aria-labelledby="unit-${index}">
        ${unitHeader(unit, index, !isLessonOpen(unit.start), art)}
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


const roboPeople = ['Robo','Murat','Mihriban','Mahmud','Fatma','Muhammed'];
let lastRoboPerson = -1;
function roboAvatar(i) {
 const colors=['#e6edf3','#376cb3','#8862b5','#35a578','#e58cb7','#476581'];
 const child=i===3||i===4, scarf=i===2||i===4;
 const face=i===0?`<rect x="21" y="12" width="58" height="48" rx="17" fill="#e7edf4" stroke="#aab8c6" stroke-width="2"/><rect x="27" y="19" width="46" height="34" rx="12" fill="#182b3b"/><circle cx="40" cy="34" r="4" fill="#65e7ff"/><circle cx="60" cy="34" r="4" fill="#65e7ff"/><path d="M43 43 Q50 49 57 43" stroke="#65e7ff" fill="none" stroke-width="2"/>`:`${scarf?'<path d="M22 43 Q15 7 50 7 Q85 7 78 43 L87 83 H13Z" fill="'+colors[i]+'"/>':''}<ellipse cx="50" cy="36" rx="23" ry="26" fill="#e8b58d"/>${!scarf?'<path d="M27 32 Q19 8 50 8 Q79 8 74 30 Q58 16 27 32" fill="#44342d"/>':''}<circle cx="42" cy="36" r="2.6" fill="#28313c"/><circle cx="58" cy="36" r="2.6" fill="#28313c"/>${i===1?'<path d="M28 39 Q30 51 39 51 Q50 45 61 51 Q70 51 72 39 L71 49 Q66 63 50 65 Q34 63 29 49Z" fill="#44342d"/>':''}<path d="M44 46 Q50 51 56 46" stroke="#9a503e" fill="none" stroke-width="2"/>${i===5?'<g fill="none" stroke="#263746" stroke-width="2"><rect x="34" y="30" width="15" height="12" rx="4"/><rect x="51" y="30" width="15" height="12" rx="4"/><path d="M49 35 H51"/></g>':''}`;
 return `<svg viewBox="0 0 100 110" xmlns="http://www.w3.org/2000/svg" aria-hidden="true"><rect x="${child?26:19}" y="59" width="${child?48:62}" height="46" rx="18" fill="${colors[i]}"/>${face}${i===0?'<rect x="39" y="72" width="22" height="19" rx="5" fill="#263746"/><path d="M45 77 H54 L50 82 H55" stroke="#65e7ff" fill="none" stroke-width="2"/>':''}${i===5?'<rect x="20" y="72" width="60" height="31" rx="4" fill="#263746"/><circle cx="50" cy="87" r="4" fill="#b9d9e8"/><rect x="17" y="99" width="66" height="5" rx="2" fill="#9baab7"/><circle cx="20" cy="92" r="5" fill="#e8b58d"/><circle cx="80" cy="92" r="5" fill="#e8b58d"/>':''}</svg>`;
}
function roboQuestion(content){
 const choices=roboPeople.map((_,i)=>i).filter(i=>i!==lastRoboPerson);
 const i=choices[Math.floor(Math.random()*choices.length)];lastRoboPerson=i;
 return `<div class="robo-question"><div class="robo-person">${roboAvatar(i)}<span>${roboPeople[i]}</span></div><div class="robo-bubble" dir="auto">${content}</div></div>`;
}

function showSpeakingQuestion(question) {
  exercise.innerHTML = `
    <p class="exercise-label">${html(session.title)}</p>
    <h2 id="lesson-title" tabindex="-1">${tr('repeatSentence')}</h2>
    ${roboQuestion(`<p class="reading-passage" lang="${question.language}" dir="auto">${html(question.answer)}</p>`)}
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
    ${roboQuestion(`<h2 id="lesson-title" tabindex="-1">${questionPrompt(question)}</h2>`)}
    ${question.clue ? `<p><bdi lang="${question.clueLanguage}">${html(question.clue)}</bdi></p>` : ''}
    ${session.passage ? `<p class="reading-passage" lang="${session.passageLanguage}" dir="auto">${html(session.passage).replace(/([.!?。！？])\s+/, "$1<br>")}</p>` : ''}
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
    if (question.reviewTopic != null) {
      const result = session.reviewResults[question.reviewTopic] ??= { correct: 0, total: 0 };
      result.total++;
      result.correct += Number(correct);
    }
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
  const { code, unit, correct, questions, mistakes } = session;
  const required = Math.ceil(questions.length * testThreshold);
  const passed = correct >= required;
  const next = displayedUnits(code)[unit + 1];
  let saved = true;
  if (passed && next) {
    if (code === 'en') {
      state.passedTests = [...new Set([...(state.passedTests ?? []), unit])];
      state.unlockedThrough = Math.max(state.unlockedThrough ?? 0, next.start);
      state.selectedLessonStart = next.start;
    } else {
      const byLanguage = state.parallelProgress ??= {};
      byLanguage[code] = { passedTests: [...new Set([...parallelTestPasses(code), unit])], selectedLessonStart: next.start };
    }
    saved = saveProgress();
  }
  const mistakeList = mistakes.map(question => {
    const { answer, answerLang } = question.plain
      ? { answer: question.answer, answerLang: question.language }
      : locale.question(question);
    return `<li>${questionPrompt(question)} <bdi lang="${answerLang}"><strong>${html(answer)}</strong></bdi></li>`;
  }).join('');

  exercise.innerHTML = `<div class="celebration">
    ${passed ? '<div class="confetti" aria-hidden="true">' + '<i></i>'.repeat(12) + '</div>' : ''}
    <h2 id="lesson-title" tabindex="-1">${tr(passed ? 'testPassed' : 'testFailed')}</h2>
    <p>${tr('testScore', { total: questions.length, correct, required })}</p>
    ${passed && next ? `<p class="goal-celebration">${tr('unitUnlocked', { unit: next.title })}</p>` : ''}
    ${!saved ? `<p>${tr('testUnsaved')}</p>` : ''}
    ${mistakes.length ? `<details class="test-review"><summary>${tr('reviewMistakes')}</summary><ul>${mistakeList}</ul></details>` : ''}
    <div class="result-actions"><button class="quiet avatar-close" type="button" data-finish-close>${tr('close')}</button></div>
  </div>`;
  render();
  exercise.querySelector('h2').focus();
}

function nextLessonActivity({ lesson, activity, story, activityIndex }) {
  if (lesson === lessons.length - 1) return 'round';
  const next = activityIndex + 1;
  if (story) return next <= storyProgress(story) ? `stories-${next}` : null;
  if (activity?.startsWith('religion-')) return next < religionTopics.length ? `religion-${next}` : null;
  if (activity?.startsWith('course-')) return next < parallelCourse.length ? `course-${next}` : 'round';
  return ['round', 'mixed', 'speaking'].includes(activity) ? activity : null;
}

function finishLesson() {
  protectStreak();
  const { lesson, correct, questions } = session;
  const accuracyXp = correct * xpPerCorrectAnswer;
  const boosted = state.activePotion?.until > Date.now();
  const lessonXp = Math.round((completionXp + accuracyXp) * (boosted ? state.activePotion.multiplier : 1));
  const accuracy = Math.round(correct * 100 / questions.length);
  if (session.activity) {
    state.activityCounts ??= {};
    state.activityCounts[session.activityKey] = activityCount(session.activityKey) + 1;
  } else if (!state.completed.includes(lesson)) {
    state.completed.push(lesson);
  }
  updateTopicResults();
  const missionsFinished = settleMissionRewards(state);
  const rewardXp = missionsFinished * missionRewardXp;
  const today = dayKey();
  const previousXp = state.days[today] ?? 0;
  state.days[today] = previousXp + lessonXp + rewardXp;
  const extended = !previousXp;
  const streakNow = streak();
  if (extended && streakNow % 10 === 0 && streakNow > 0) {
    state.chests ??= []; state.chests.push(streakNow);
  }
  if (missionsFinished) for(let i=0;i<missionsFinished;i++) grantPotion();
  const previousDaily = state.dailyAnswers?.day === today ? state.dailyAnswers : null;
  const daily = { day: today, correct: (previousDaily?.correct ?? 0) + correct, rewards: { ...previousDaily?.rewards } };
  let dailyGems = 0;
  if (true) {
    for (const [key, target, count] of dailyMissionGoals(today, daily.correct)) {
      if (count < target || Object.hasOwn(daily.rewards, key)) continue;
      const gems = 1 + Math.floor(Math.random() * 90);
      daily.rewards[key] = gems;
      dailyGems += gems; grantPotion();
    }
  }
  state.dailyAnswers = daily;
  if (dailyGems) state.gems = (state.gems ?? 0) + dailyGems;
  const reachedGoal = previousXp < dailyGoal && state.days[today] >= dailyGoal;
  const saved = saveProgress();
  if (session.activity === 'round' && accuracy < 80 && saved && !missionsFinished && !dailyGems && !reachedGoal && !boosted) {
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
    ${extended ? `<p class="goal-celebration streak-flare">🔥 Tebrikler! Serini ${streakNow} güne çıkardın!</p><div class="streak-track">${Array.from({length:10},(_,i)=>`<span class="${i<(streakNow%10||10)?'lit':''}">${i===9?'🎁':i<(streakNow%10||10)?'🔥':'○'}</span>`).join('')}</div>` : ''}
    ${extended && streakNow % 10 === 0 ? '<p class="goal-celebration">🎁 Seri sandığın hazır! Görevler bölümünden aç.</p>' : ''}
    ${boosted ? `<p class="goal-celebration">🧪 ${state.activePotion.multiplier}× puan!</p>` : ''}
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
  if (event.target.closest('[data-edit-name]')) { editName(); return; }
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
  session = { code: targetLanguage(), ...options, questions: options.questions.map(withChoices), index: 0, correct: 0, mistakes: [], reviewResults: {} };
  showQuestion();
  if (!dialog.open) dialog.showModal();
  exercise.querySelector('h2').focus();
}

function startLesson(lesson) {
  if (!lessonCompleted('en', lesson) && lesson !== currentLesson('en')) return;
  startSession({ lesson, title: locale.courseText(lessons[lesson].title), questions: lessons[lesson].questions });
}

function startActivity(activity, previousResult) {
  const code = targetLanguage();
  if (['round', 'mixed', 'speaking'].includes(activity)) {
    if (activity === 'speaking' && (!audioAvailable() || !speechRecognition)) return;
    const activityKey = `${activity}-${code}`;
    const count = activityCount(activityKey);
    const title = t(activity === 'round' ? 'adaptiveRound' : 'practiceRound', { number: count + 1 });
    const questions = activity === 'speaking'
      ? (count ? parallelSpeakingQuestions(studyTopics(code, count)[0], code) : speakingQuestions(code))
      : reviewQuestions(code, count, activity === 'mixed');
    startSession({ activity, activityKey, previousResult, title: `${targetLanguages[code]} · ${title}`, questions });
    return;
  }

  const [kind, number] = activity.split('-');
  const activityIndex = Number(number);
  if (kind === 'course') {
    if (code === 'en' || (!lessonCompleted(code, activityIndex) && activityIndex !== currentLesson(code))) return;
    startSession({
      activity, activityIndex, activityKey: parallelKey(code, activityIndex),
      title: (["en","tr","ug","ar"].includes(code) ? parallelTitle(activityIndex, locale.code) : `${locale.code === "tr" ? "Başlangıç alıştırması" : "Starter practice"} ${activityIndex+1}`), questions: parallelQuestions(activityIndex, code, locale.code),
    });
    return;
  }
  const story = kind === 'stories' ? code : null;
  const entry = (story ? (multilingualStories[story] ?? []) : religionTopics)[activityIndex];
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
  if (event.target.id !== 'target-language' || !readyTargetLanguages.has(event.target.value)) return;
  state.targetLanguage = event.target.value;
  saveProgress();
  render();
  main.querySelector('#target-language').focus();
  showPlacement();
});

main.addEventListener('click', event => {
  const chest=event.target.closest('[data-chest]');
  if(chest){const n=state.chests?.splice(Number(chest.dataset.chest),1)[0]; if(n){state.gems=(state.gems??0)+n*5;grantPotion();saveProgress();render();alert(`🎁 +${n*5} mücevher ve puan iksiri!`);}return;}
  const potion=event.target.closest('[data-potion]');
  if(potion){if(state.activePotion?.until>Date.now())return;const p=state.potionBag?.splice(Number(potion.dataset.potion),1)[0];if(p){state.activePotion={...p,until:Date.now()+p.minutes*60000};saveProgress();render();}return;}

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
  const code = targetLanguage();
  const courseUnits = displayedUnits(code);
  const unit = jumpUnit - 1;
  if (!courseUnits[unit] || !courseUnits[jumpUnit] || courseLessonOpen(code, courseUnits[jumpUnit].start)) return;
  const questions = code === 'en' ? testQuestions(unit) : parallelTestQuestions(unit, code, locale.code);
  startSession({ code, unit, jumpUnit, title: `${courseUnits[unit].title} · ${t('unitTest')}`, questions });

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
  const jumpStart = session.jumpUnit == null ? null : displayedUnits(session.code)[session.jumpUnit].start;
  const jumpLesson = session.code === 'en' ? `[data-lesson="${jumpStart}"]` : `[data-activity="course-${jumpStart}"]`;
  const selector = session.activity
    ? `[data-activity="${session.activity}"]`
    : session.jumpUnit != null
    ? `[data-jump-unit="${session.jumpUnit}"], ${jumpLesson}`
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
  const next = currentLesson(code);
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
  const unit = units[Math.round(level * (units.length-1) / 4)];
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
setInterval(()=>{const el=document.querySelector('#potion-clock');const ms=(state.activePotion?.until??0)-Date.now();if(el)el.textContent=ms>0?`🧪 ${state.activePotion.multiplier}× · ${Math.floor(ms/60000)}:${String(Math.floor(ms/1000)%60).padStart(2,'0')}`:'';if(ms<=0&&state.activePotion){delete state.activePotion;saveProgress();render();}},1000);

if ('serviceWorker'  in navigator && /^https?:$/u.test(location.protocol)) {
  navigator.serviceWorker.register('./service-worker.js').catch(() => {});
}
