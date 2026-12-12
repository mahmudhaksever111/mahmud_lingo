import { lessons, units } from './lessons.js';
import { englishGlosses, englishCourseText } from './course-en.js';
import { courseLocales } from './course-locales.js';
import { islamicContextLocales } from './islamic-context.js';
import { islamicLessonLocales } from './islamic-lessons.js';
import { uiLocales } from './ui-locales.js';
// Browser translation options offered in the language menu.
const browserLanguages = 'ar bg bn cs da de el en es fi fr he hi hr hu id it ja kn ko lt mr nl no pl pt ro ru sk sl sv ta te th tr uk vi'.split(' ');
const preferenceKey = 'mahmud-lingo-language';
const cachePrefix = 'mahmud-lingo-translations-v1-';
const quotePattern = /“([^”]+)”/u;
const tokenPattern = /\{([a-zA-Z]+)\}/gu;
// Keep the Uyghur autonym available when the browser lacks Uyghur display names.
const nativeNames = new Map([['ug', 'ئۇيغۇرچە']]);
const languageName = new Intl.DisplayNames(['en'], { type: 'language' });
const bundled = ['en', 'tr', ...Object.keys(courseLocales).filter(code => Object.hasOwn(uiLocales, code))];
const available = new Set('en tr ug ar de fr es pt it ru uk pl nl ja ko hi bn ur fa id ms vi th kk uz ky az el sv sw'.split(' '));
const languagePriority = new Map([['ug', 0], ['tr', 1], ['en', 2]]);
const englishCourse = { ...englishGlosses, ...englishCourseText, ...islamicContextLocales.en, ...islamicLessonLocales.en };

export function languageOptions() {
  return [...available].map(code => {
    if (!nativeNames.has(code)) nativeNames.set(code, new Intl.DisplayNames([code], { type: 'language' }).of(code));
    return { code, name: nativeNames.get(code), englishName: languageName.of(code), bundled: bundled.includes(code) };
  }).sort((a, b) => {
    const priorityA = languagePriority.get(a.code) ?? languagePriority.size;
    const priorityB = languagePriority.get(b.code) ?? languagePriority.size;
    return priorityA - priorityB || a.englishName.localeCompare(b.englishName, 'en');
  });
}

function read(key) {
  try {
    return localStorage.getItem(key);
  } catch {
    return null;
  }
}

function write(key, value) {
  try {
    localStorage.setItem(key, value);
  } catch {
    // The current page retains the selected language in memory.
  }
}

function readCache(code) {
  try {
    return JSON.parse(read(cachePrefix + code));
  } catch {
    return null;
  }
}

const toEnglishPrompts = new Set([
  '{text} İngilizcede nasıl söylenir?',
  '{text} cümlesini İngilizce yaz.',
  '{text} kelimesini İngilizce yaz.',
  'Yön olarak {text} kelimesini İngilizce yaz.',
  '{text}yi İngilizce yaz.',
  'Hangi kelime {text} demektir?',
  '{text} gününü İngilizce yaz.',
  'Hava için {text} kelimesini İngilizce yaz.',
]);

function questionParts(question) {
  const quote = question.prompt.match(quotePattern)?.[1];
  const shell = question.prompt.replace(quotePattern, '{text}');
  return { quote, shell, toEnglish: toEnglishPrompts.has(shell) };
}

function languageNeutral(value) {
  return /^[\d.,:\s]+$/u.test(value);
}

function courseStrings() {
  const strings = new Set();
  for (const unit of units) {
    for (const value of [unit.title, unit.description, unit.difficulty]) strings.add(value);
  }
  for (const lesson of lessons) {
    strings.add(lesson.title);
    strings.add(lesson.description);
    for (const question of lesson.questions) {
      const { quote, shell, toEnglish } = questionParts(question);
      strings.add(shell);
      if (toEnglish && quote) strings.add(quote);
      if (!toEnglish) {
        for (const choice of question.choices ?? []) {
          if (!languageNeutral(choice)) strings.add(choice);
        }
      }
    }
  }
  return [...strings];
}

function localized(code, ui, course = {}) {
  return {
    code,
    dir: ['ar', 'he', 'ug'].includes(code) ? 'rtl' : 'ltr',
    t(key, params = {}) {
      const message = (ui[key] ?? uiLocales.en[key] ?? key).replace(/\bXP\b/g, ui.points ?? uiLocales.en.points);
      return message.replace(tokenPattern, (token, name) => params[name] ?? token);
    },
    courseText(value) {
      if (code === 'tr' || languageNeutral(value)) return value;
      return course[value] ?? englishCourse[value] ?? value;
    },
    question(question) {
      const { quote, shell, toEnglish } = questionParts(question);
      return {
        shell: this.courseText(shell),
        quote: toEnglish ? this.courseText(quote) : quote,
        quoteLang: toEnglish ? code : 'en',
        answerLang: toEnglish ? 'en' : code,
        choices: question.choices?.map(choice => toEnglish ? choice : this.courseText(choice)),
        answer: toEnglish ? question.answer : this.courseText(question.answer),
      };
    },
  };
}

function fromBundle(code) {
  if (!available.has(code)) return null;
  if (code === 'tr') return localized(code, uiLocales.tr);
  if (code === 'en') return localized(code, uiLocales.en, englishCourse);
  if (bundled.includes(code)) {
    return localized(code, uiLocales[code], { ...courseLocales[code], ...islamicContextLocales[code], ...islamicLessonLocales[code] });
  }
  const cache = readCache(code);
  if (cache?.ui && cache.course) return localized(code, cache.ui, cache.course);
  return null;
}

export function initialLanguage(sharedCode) {
  const preferred = fromBundle(sharedCode) ?? fromBundle(read(preferenceKey));
  if (preferred) return { locale: preferred, needsSelection: false };
  for (const language of navigator.languages ?? [navigator.language]) {
    const match = fromBundle(language) ?? fromBundle(language?.split('-')[0]);
    if (match) return { locale: match, needsSelection: true };
  }
  return { locale: fromBundle('en'), needsSelection: true };
}

function preserveTokens(source, result) {
  const tokens = [...source.matchAll(tokenPattern)].map(match => match[0]).sort();
  const translated = [...result.matchAll(tokenPattern)].map(match => match[0]).sort();
  return tokens.join('|') === translated.join('|');
}

async function translateOne(translator, source, signal) {
  const result = (await translator.translate(source, { signal })).trim();
  if (result && preserveTokens(source, result)) return result;
  if (!source.includes('{')) throw new Error('Empty translation');
  // Translate surrounding phrases individually if a model changes an interpolation token.
  const parts = source.split(/(\{[a-zA-Z]+\})/u);
  for (let index = 0; index < parts.length; index += 2) {
    const value = parts[index];
    if (value.trim()) {
      const translated = (await translator.translate(value.trim(), { signal })).trim();
      if (!translated) throw new Error('Empty translation');
      parts[index] = value.replace(value.trim(), () => translated);
    }
  }
  return parts.join('');
}

async function translateStrings(translator, sources, signal) {
  const result = {};
  for (let offset = 0; offset < sources.length; offset += 16) {
    const batch = sources.slice(offset, offset + 16);
    const joined = await translator.translate(batch.join('\n§\n'), { signal });
    const lines = joined.split(/\s*§\s*/u).map(line => line.trim());
    for (const [index, source] of batch.entries()) {
      result[source] = lines.length === batch.length && lines[index] && preserveTokens(source, lines[index])
        ? lines[index]
        : await translateOne(translator, source, signal);
    }
  }
  return result;
}

export async function chooseLanguage(code, signal) {
  if (!available.has(code)) throw new Error('Unknown language');
  let language = fromBundle(code);
  if (!bundled.includes(code) && globalThis.Translator) {
    const cached = readCache(code);
    const uiEntries = Object.entries(uiLocales.tr).filter(([key]) => !Object.hasOwn(cached?.ui ?? {}, key));
    const courseEntries = courseStrings().filter(source => !Object.hasOwn(cached?.course ?? {}, source));
    if (uiEntries.length || courseEntries.length) {
      try {
        language = await translateLanguage(code, cached, uiEntries, courseEntries, signal);
      } catch (error) {
        if (!language || signal?.aborted) throw error;
      }
    }
  }
  if (!language) throw new Error('Browser translation unavailable');
  signal?.throwIfAborted();
  write(preferenceKey, code);
  return language;
}

async function translateLanguage(code, cached, uiEntries, courseEntries, signal) {
  // Start creating the translator during the click so browser user activation is preserved.
  const translator = await globalThis.Translator.create({ sourceLanguage: 'tr', targetLanguage: code, signal });
  try {
    const sources = [...new Set([...uiEntries.map(([, value]) => value), ...courseEntries])];
    const translated = await translateStrings(translator, sources, signal);
    const course = { ...cached?.course, ...translated };
    const ui = { ...cached?.ui, ...Object.fromEntries(uiEntries.map(([key, source]) => [key, translated[source]])) };
    signal?.throwIfAborted();
    write(cachePrefix + code, JSON.stringify({ ui, course }));
    return localized(code, ui, course);
  } finally {
    translator.destroy();
  }
}
