import { useState, useCallback, useRef, useEffect } from 'react';
import * as Speech from 'expo-speech';
import { compute, fmt } from '../utils/arithmetic';
import { buildEquationText } from '../utils/speech';
import { useLanguage } from '../context/LanguageContext';
import type { Operator } from '../types';

const WORD_INTERVAL_MS = 480;

export interface HistoryEntry {
  id:         string;
  expression: string;
  result:     string;
  words:      string;
}

export interface CalculatorState {
  display:      string;
  expr:         string;
  isError:      boolean;
  speechText:   string;
  history:      HistoryEntry[];
  speakAsType:  boolean;
}

export interface CalculatorHandlers {
  digit:             (d: string) => void;
  decimal:           () => void;
  operator:          (op: Operator) => void;
  equals:            () => void;
  clear:             () => void;
  backspace:         () => void;
  toggleSign:        () => void;
  percent:           () => void;
  repeatSpeech:      () => void;
  clearHistory:      () => void;
  loadFromHistory:   (entry: HistoryEntry) => void;
  toggleSpeakAsType: () => void;
}

export function useCalculator(): CalculatorState & CalculatorHandlers {
  const { language } = useLanguage();

  const [display,     setDisplay]     = useState<string>('0');
  const [expr,        setExpr]        = useState<string>('');
  const [speechText,  setSpeechText]  = useState<string>('');
  const [stored,      setStored]      = useState<number | null>(null);
  const [op,          setOp]          = useState<Operator | null>(null);
  const [fresh,       setFresh]       = useState<boolean>(false);
  const [evaluated,   setEvaluated]   = useState<boolean>(false);
  const [history,     setHistory]     = useState<HistoryEntry[]>([]);
  const [speakAsType, setSpeakAsType] = useState<boolean>(false);

  const streamTimer = useRef<ReturnType<typeof setInterval> | null>(null);
  const speechDelay = useRef<ReturnType<typeof setTimeout>  | null>(null);
  const languageRef = useRef(language);
  languageRef.current = language;

  const stopStream = (): void => {
    if (streamTimer.current !== null) {
      clearInterval(streamTimer.current);
      streamTimer.current = null;
    }
  };

  const startStream = (fullText: string): void => {
    stopStream();
    setSpeechText('');
    const words = fullText.split(' ');
    let i = 0;
    streamTimer.current = setInterval(() => {
      i++;
      setSpeechText(words.slice(0, i).join(' '));
      if (i >= words.length) stopStream();
    }, WORD_INTERVAL_MS);
  };

  const stopThenSpeak = (text: string): void => {
    if (speechDelay.current !== null) clearTimeout(speechDelay.current);
    Speech.stop();
    speechDelay.current = setTimeout(() => {
      Speech.speak(text, {
        rate: 0.9, pitch: 1.0, volume: 1.0,
        language: languageRef.current.code,
      });
      startStream(text);
    }, 120);
  };

  useEffect(() => () => {
    stopStream();
    if (speechDelay.current !== null) clearTimeout(speechDelay.current);
  }, []);

  // ── Digit ──────────────────────────────────────────────────────────────────
  const digit = useCallback((d: string): void => {
    setDisplay(prev => {
      if (fresh || evaluated) return d;
      if (prev === '0') return d;
      if (prev.length >= 15) return prev;
      return prev + d;
    });
    setFresh(false);
    setEvaluated(false);
    if (speakAsType) {
      Speech.stop();
      Speech.speak(d, { rate: 1.0, pitch: 1.0, volume: 1.0, language: languageRef.current.code });
    }
  }, [fresh, evaluated, speakAsType]);

  // ── Decimal ────────────────────────────────────────────────────────────────
  const decimal = useCallback((): void => {
    if (fresh || evaluated) {
      setDisplay('0.');
      setFresh(false);
      setEvaluated(false);
      return;
    }
    setDisplay(prev => (prev.includes('.') ? prev : prev + '.'));
  }, [fresh, evaluated]);

  // ── Operator ───────────────────────────────────────────────────────────────
  const operator = useCallback((nextOp: Operator): void => {
    const cur = parseFloat(display);
    let result = cur;
    if (stored !== null && !fresh) {
      result = compute(stored, op!, cur);
      const f = fmt(result);
      setDisplay(f);
      setExpr(`${f} ${nextOp}`);
    } else {
      setExpr(`${display} ${nextOp}`);
    }
    setStored(result);
    setOp(nextOp);
    setFresh(true);
    setEvaluated(false);
  }, [display, stored, op, fresh]);

  // ── Equals ─────────────────────────────────────────────────────────────────
  const equals = useCallback((): void => {
    if (stored === null || op === null) {
      if (speechText) stopThenSpeak(speechText);
      return;
    }
    const cur    = parseFloat(display);
    const result = compute(stored, op, cur);
    const f      = fmt(result);

    setExpr(`${stored} ${op} ${cur} =`);
    setDisplay(f);
    setStored(null);
    setOp(null);
    setFresh(false);
    setEvaluated(true);

    const text = buildEquationText(stored, op, cur, result, languageRef.current);
    stopThenSpeak(text);

    if (isFinite(result)) {
      setHistory(prev => [{
        id:         Date.now().toString(),
        expression: `${stored} ${op} ${cur} =`,
        result:     f,
        words:      text,
      }, ...prev].slice(0, 20));
    }
  }, [display, stored, op, speechText]);

  // ── Clear ──────────────────────────────────────────────────────────────────
  const clear = useCallback((): void => {
    Speech.stop();
    stopStream();
    if (speechDelay.current !== null) clearTimeout(speechDelay.current);
    setSpeechText('');
    setDisplay('0');
    setExpr('');
    setStored(null);
    setOp(null);
    setFresh(false);
    setEvaluated(false);
  }, []);

  // ── Backspace (always active) ──────────────────────────────────────────────
  const backspace = useCallback((): void => {
    stopStream();
    setSpeechText('');
    if (evaluated) {
      setEvaluated(false);
      setExpr('');
      setDisplay(prev => (prev.length > 1 ? prev.slice(0, -1) : '0'));
    } else if (fresh) {
      setFresh(false);
      setStored(null);
      setOp(null);
      setExpr('');
    } else {
      setDisplay(prev => (prev.length > 1 ? prev.slice(0, -1) : '0'));
    }
  }, [evaluated, fresh]);

  // ── Toggle sign ────────────────────────────────────────────────────────────
  const toggleSign = useCallback((): void => {
    setDisplay(prev => {
      const n = parseFloat(prev);
      if (isNaN(n) || n === 0) return prev;
      return fmt(-n);
    });
  }, []);

  // ── Percent ────────────────────────────────────────────────────────────────
  const percent = useCallback((): void => {
    setDisplay(prev => {
      const n = parseFloat(prev);
      if (isNaN(n)) return prev;
      return fmt(n / 100);
    });
  }, []);

  // ── Repeat speech ──────────────────────────────────────────────────────────
  const repeatSpeech = useCallback((): void => {
    if (!speechText) return;
    stopThenSpeak(speechText);
  }, [speechText]);

  // ── History ────────────────────────────────────────────────────────────────
  const clearHistory = useCallback((): void => {
    setHistory([]);
  }, []);

  const loadFromHistory = useCallback((entry: HistoryEntry): void => {
    Speech.stop();
    stopStream();
    setSpeechText(entry.words);
    setDisplay(entry.result);
    setExpr(entry.expression);
    setStored(null);
    setOp(null);
    setFresh(false);
    setEvaluated(true);
  }, []);

  // ── Speak as type ──────────────────────────────────────────────────────────
  const toggleSpeakAsType = useCallback((): void => {
    setSpeakAsType(prev => !prev);
  }, []);

  const isError = display === '∞' || display === '-∞' || display === 'Error';

  return {
    display, expr, speechText, isError,
    history, speakAsType,
    digit, decimal, operator, equals, clear, backspace,
    toggleSign, percent, repeatSpeech,
    clearHistory, loadFromHistory, toggleSpeakAsType,
  };
}
