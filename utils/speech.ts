import { toCardinalLocale } from './n2wordsAdapter';
import type { AppLanguage } from '../constants/languages';
import type { Operator } from '../types';

export function operatorToWord(op: Operator, lang: AppLanguage): string {
  return lang.operators[op];
}

/**
 * Convert a number to its spoken phrase in the given language.
 * Infinity / NaN fall back to language-specific phrases.
 */
export function toSpeechText(num: number, lang: AppLanguage): string {
  if (!isFinite(num)) {
    return num > 0 ? lang.infinity : `${lang.operators['−']} ${lang.infinity}`;
  }
  if (isNaN(num)) return '???';
  return toCardinalLocale(num, lang.n2wordsId);
}

/** Build the full "a op b equals result" sentence. */
export function buildEquationText(
  stored: number,
  op: Operator,
  cur: number,
  result: number,
  lang: AppLanguage,
): string {
  if (!isFinite(result)) return lang.divByZero;
  return [
    toSpeechText(stored, lang),
    operatorToWord(op, lang),
    toSpeechText(cur, lang),
    lang.equalsWord,
    toSpeechText(result, lang),
  ].join(' ');
}
