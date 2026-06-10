import { toCardinal as enUS } from 'n2words/en-US';
import { toCardinal as frFR } from 'n2words/fr-FR';
import { toCardinal as esES } from 'n2words/es-ES';
import { toCardinal as deDE } from 'n2words/de-DE';
import { toCardinal as ptBR } from 'n2words/pt-BR';
import { toCardinal as ruRU } from 'n2words/ru-RU';
import { toCardinal as itIT } from 'n2words/it-IT';
import { toCardinal as nlNL } from 'n2words/nl-NL';

type CardinalFn = (value: number | string | bigint) => string;

const LOCALES: Record<string, CardinalFn> = {
  'en-US': enUS,
  'fr-FR': frFR,
  'es-ES': esES,
  'de-DE': deDE,
  'pt-BR': ptBR,
  'ru-RU': ruRU,
  'it-IT': itIT,
  'nl-NL': nlNL,
};

/** Convert a number to words in the given n2words locale ID. */
export function toCardinalLocale(num: number, localeId: string): string {
  const fn = LOCALES[localeId] ?? enUS;
  // Cap to 3 decimal places to avoid floating point noise
  const cleaned = parseFloat(num.toFixed(3));
  return fn(cleaned);
}
