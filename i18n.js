import { englishGlosses, englishCourseText } from './course-en.js';
import { courseLocales } from './course-locales.js';
import { islamicContextLocales } from './islamic-context.js';
import { islamicLessonLocales } from './islamic-lessons.js';
import { uiLocales } from './ui-locales.js';

const preferenceKey = 'mahmud-lingo-language';
const quotePattern = /“([^”]+)”/u;
const tokenPattern = /\{([a-zA-Z]+)\}/gu;
const languageNames = { tr: 'Türkçe', en: 'English', ug: 'ئۇيغۇرچە', ar: 'العربية' };
const englishNames = new Intl.DisplayNames(['en'], { type: 'language' });
const englishCourse = { ...englishGlosses, ...englishCourseText, ...islamicContextLocales.en, ...islamicLessonLocales.en };

export function languageOptions() {
  return Object.entries(languageNames).map(([code, name]) => ({
    code, name, englishName: englishNames.of(code),
  }));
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
  if (!Object.hasOwn(languageNames, code)) return null;
  if (code === 'tr') return localized(code, uiLocales.tr);
  if (code === 'en') return localized(code, uiLocales.en, englishCourse);
  return localized(code, uiLocales[code], { ...courseLocales[code], ...islamicContextLocales[code], ...islamicLessonLocales[code] });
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

export async function chooseLanguage(code, signal) {
  const language = fromBundle(code);
  if (!language) throw new Error('Unknown language');
  signal?.throwIfAborted();
  write(preferenceKey, code);
  return language;
}
