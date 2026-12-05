import { activityQuestion, shuffle } from './activities.js';
import { firstCourseTitles, firstCourseUnits } from './course-path-first.js';
import { lastCourseTitles, lastCourseUnits } from './course-path-last.js';

const languageColumns = ['tr', 'en', 'ug', 'ar'];
const courseTitles = {
  ug: [...firstCourseTitles.ug, ...lastCourseTitles.ug],
  ar: [...firstCourseTitles.ar, ...lastCourseTitles.ar],
};

export const parallelCourse = [...firstCourseUnits, ...lastCourseUnits];
const wordsByColumn = languageColumns.map((_, column) =>
  [...new Set(parallelCourse.flatMap(([, , rows]) => rows.map(row => splitPhrase(row[column]).word)))]);

function splitPhrase(phrase) {
  const words = [...phrase.matchAll(/[\p{L}\p{M}\p{N}]+(?:[-’'][\p{L}\p{M}\p{N}]+)*/gu)];
  const word = words.length > 2 && words.at(-1)[0].length < 4 ? words.at(-2) : words.at(-1);
  return { word: word[0], blank: phrase.slice(0, word.index) + '___' + phrase.slice(word.index + word[0].length) };
}

export function parallelTitle(index, interfaceCode) {
  const [titleTr, titleEn] = parallelCourse[index];
  if (interfaceCode === 'tr') return titleTr;
  return courseTitles[interfaceCode]?.[index] ?? titleEn;
}

export function parallelQuestions(index, targetCode, interfaceCode) {
  const fallbackCode = targetCode === 'en' ? 'tr' : 'en';
  const clueCode = languageColumns.includes(interfaceCode) && interfaceCode !== targetCode ? interfaceCode : fallbackCode;
  const targetColumn = languageColumns.indexOf(targetCode);
  const clueColumn = languageColumns.indexOf(clueCode);
  const phrases = parallelCourse[index][2].map(row => ({
    target: row[targetColumn],
    clue: row[clueColumn],
    ...splitPhrase(row[targetColumn]),
  }));
  const questionSet = (prompt, answer, answerLanguage, promptLanguage) => shuffle(phrases).map(phrase => {
    const alternatives = shuffle(phrases.filter(other => other[answer] !== phrase[answer])).slice(0, 2);
    return activityQuestion(phrase[prompt], phrase[answer], alternatives.map(other => other[answer]),
      answerLanguage, { promptLanguage, instruction: 'writeInTarget' });
  });
  const gaps = shuffle(phrases).map(phrase => {
    const choices = new Set([
      ...shuffle(phrases.map(other => other.word)),
      ...shuffle(wordsByColumn[targetColumn]),
    ]);
    choices.delete(phrase.word);
    return activityQuestion(phrase.blank, phrase.word, [...choices].slice(0, 2), targetCode, {
      instruction: 'completePhrase',
      clue: phrase.clue,
      clueLanguage: clueCode,
    });
  });
  return [...questionSet('clue', 'target', targetCode, clueCode), ...questionSet('target', 'clue', clueCode, targetCode), ...gaps];
}
