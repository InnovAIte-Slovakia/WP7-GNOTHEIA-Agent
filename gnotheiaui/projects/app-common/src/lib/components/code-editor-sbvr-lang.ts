import { completeFromList } from '@codemirror/autocomplete';
import { HighlightStyle, LanguageSupport, StreamLanguage, syntaxHighlighting } from '@codemirror/language';
import { tags as t } from '@lezer/highlight';

const sbvrKeywords = [
  'it is obligatory that', 'it is necessary that', 'it is permitted that',
  'it is forbidden that', 'it is not possible that', 'it is possible that',
  'each', 'some', 'at least one', 'exactly one', 'at least', 'at most',
  'more than', 'less than', 'if', 'then', 'and', 'or', 'unless', 'only if',
  'whose', 'that', 'which', 'no', 'a', 'an', 'the'
];

const sbvrVerbs = [
  'is backed by', 'is owned by', 'is rented to', 'is prohibited from',
  'is',
  'has'
];

const completions = [
  ...sbvrKeywords.map((k) => ({ label: k, type: 'keyword' })),
  ...sbvrVerbs.map((v) => ({ label: v, type: 'property' }))
];

const sortedKeywords = [...sbvrKeywords].sort((a, b) => b.length - a.length);
const sortedVerbs = [...sbvrVerbs].sort((a, b) => b.length - a.length);

export const sbvrLanguage = StreamLanguage.define({
  startState() {
    return { isFirstWord: true };
  },
  token(stream, state) {
    // Handle whitespace
    if (stream.eatSpace()) return null;

    // Handle comments (// or --)
    if (stream.match('//') || stream.match('--')) {
      stream.skipToEnd();
      return 'comment';
    }

    // Handle Rule Code (First word of the line)
    if (state.isFirstWord) {
      state.isFirstWord = false;
      // Match a code like R1, Rule_1, 1.0, etc.
      if (stream.match(/[A-Za-z0-9-.]+/)) {
        return 'labelName'; // Dedicated tag for Rule Code
      }
    }

    // Match Keywords (Orange)
    for (const keyword of sortedKeywords) {
      if (stream.match(keyword, true, true)) {
        return 'keyword';
      }
    }

    // Match common Verbs (Blue)
    for (const verb of sortedVerbs) {
      if (stream.match(verb, true, true)) {
        return 'propertyName';
      }
    }

    // Simple heuristic for Terms (Green)
    if (stream.match(/^[a-z][a-z0-9]*/)) {
      return 'typeName';
    }

    // Simple heuristic for Names (Green Bold)
    if (stream.match(/^[A-Z][a-z0-9]*/)) {
      return 'className';
    }

    stream.next();
    // Reset first word state on newline (handled by StreamLanguage calling token with fresh stream per line)
    return null;
  },
  blankLine(state) {
    state.isFirstWord = true;
  }
});

export function sbvr() {
  return new LanguageSupport(sbvrLanguage, [
    sbvrLanguage.data.of({
      autocomplete: completeFromList(completions)
    })
  ]);
}

export const sbvrHighlightStyle = HighlightStyle.define([
  { tag: t.labelName, color: '#e91e63', fontWeight: 'bold' }, // Pink for Rule Code
  { tag: t.keyword, color: '#ff8c00', fontWeight: 'bold' }, // Orange
  { tag: t.typeName, color: '#228b22', textDecoration: 'underline' }, // Green Term
  { tag: t.className, color: '#228b22', textDecoration: 'underline', fontWeight: 'bold' }, // Green Name
  { tag: t.propertyName, color: '#0000ff', fontStyle: 'italic' }, // Blue Verb
  { tag: t.comment, color: '#9e9e9e', fontStyle: 'italic' } // Grey for Comments
]);

export const sbvrTheme = syntaxHighlighting(sbvrHighlightStyle);
