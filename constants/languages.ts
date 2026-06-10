import type { Operator } from '../types';

export interface AppLanguage {
  /** expo-speech language tag */
  code: string;
  /** n2words import path suffix */
  n2wordsId: string;
  name: string;
  flag: string;
  operators: Record<Operator, string>;
  equalsWord: string;
  infinity: string;
  divByZero: string;
}

export const LANGUAGES: AppLanguage[] = [
  {
    code: 'en-US', n2wordsId: 'en-US',
    name: 'English', flag: '🇺🇸',
    operators: { '+': 'plus', '−': 'minus', '×': 'times', '÷': 'divided by' },
    equalsWord: 'equals', infinity: 'infinity', divByZero: 'cannot divide by zero',
  },
  {
    code: 'fr-FR', n2wordsId: 'fr-FR',
    name: 'French', flag: '🇫🇷',
    operators: { '+': 'plus', '−': 'moins', '×': 'fois', '÷': 'divisé par' },
    equalsWord: 'égale', infinity: 'infini', divByZero: 'division par zéro',
  },
  {
    code: 'es-ES', n2wordsId: 'es-ES',
    name: 'Spanish', flag: '🇪🇸',
    operators: { '+': 'más', '−': 'menos', '×': 'por', '÷': 'dividido entre' },
    equalsWord: 'igual a', infinity: 'infinito', divByZero: 'no se puede dividir entre cero',
  },
  {
    code: 'de-DE', n2wordsId: 'de-DE',
    name: 'German', flag: '🇩🇪',
    operators: { '+': 'plus', '−': 'minus', '×': 'mal', '÷': 'geteilt durch' },
    equalsWord: 'ergibt', infinity: 'unendlich', divByZero: 'division durch null',
  },
  {
    code: 'pt-BR', n2wordsId: 'pt-BR',
    name: 'Portuguese', flag: '🇧🇷',
    operators: { '+': 'mais', '−': 'menos', '×': 'vezes', '÷': 'dividido por' },
    equalsWord: 'igual a', infinity: 'infinito', divByZero: 'não é possível dividir por zero',
  },
  {
    code: 'ru-RU', n2wordsId: 'ru-RU',
    name: 'Russian', flag: '🇷🇺',
    operators: { '+': 'плюс', '−': 'минус', '×': 'умножить на', '÷': 'разделить на' },
    equalsWord: 'равно', infinity: 'бесконечность', divByZero: 'деление на ноль',
  },
  {
    code: 'it-IT', n2wordsId: 'it-IT',
    name: 'Italian', flag: '🇮🇹',
    operators: { '+': 'più', '−': 'meno', '×': 'per', '÷': 'diviso' },
    equalsWord: 'uguale a', infinity: 'infinito', divByZero: 'divisione per zero',
  },
  {
    code: 'nl-NL', n2wordsId: 'nl-NL',
    name: 'Dutch', flag: '🇳🇱',
    operators: { '+': 'plus', '−': 'min', '×': 'maal', '÷': 'gedeeld door' },
    equalsWord: 'is', infinity: 'oneindig', divByZero: 'delen door nul',
  },
];

export const DEFAULT_LANGUAGE = LANGUAGES[0];
