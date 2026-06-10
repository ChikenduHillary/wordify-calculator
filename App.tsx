import React, { useState, useMemo } from 'react';
import { StatusBar, StyleSheet } from 'react-native';
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';
import { ThemeProvider, useTheme }       from './context/ThemeContext';
import { LanguageProvider }              from './context/LanguageContext';
import { Display }        from './components/Display';
import { Header }         from './components/Header';
import { HistoryPanel }   from './components/HistoryPanel';
import { Keypad }         from './components/Keypad';
import { LanguagePicker } from './components/LanguagePicker';
import { useCalculator }  from './hooks/useCalculator';

function CalculatorApp() {
  const { theme, isDark } = useTheme();
  const styles = useMemo(() => makeStyles(theme.bg), [theme]);
  const [historyOpen,  setHistoryOpen]  = useState(false);
  const [languageOpen, setLanguageOpen] = useState(false);

  const {
    display, expr, speechText, isError,
    history, speakAsType,
    digit, decimal, operator, equals,
    clear, backspace, toggleSign, repeatSpeech,
    clearHistory, loadFromHistory, toggleSpeakAsType,
  } = useCalculator();

  return (
    <SafeAreaView style={styles.safe}>
      <StatusBar
        barStyle={isDark ? 'light-content' : 'dark-content'}
        backgroundColor={theme.bg}
      />
      <Header
        speakAsType={speakAsType}
        onOpenHistory={() => setHistoryOpen(true)}
        onOpenLanguage={() => setLanguageOpen(true)}
        onToggleSpeakAsType={toggleSpeakAsType}
      />
      <Display
        display={display}
        expr={expr}
        isError={isError}
        speechText={speechText}
        onRepeat={repeatSpeech}
      />
      <Keypad
        onDigit={digit}
        onOperator={operator}
        onEquals={equals}
        onClear={clear}
        onBackspace={backspace}
        onToggleSign={toggleSign}
        onDecimal={decimal}
      />
      <HistoryPanel
        visible={historyOpen}
        history={history}
        onClose={() => setHistoryOpen(false)}
        onLoad={loadFromHistory}
        onClearHistory={clearHistory}
      />
      <LanguagePicker
        visible={languageOpen}
        onClose={() => setLanguageOpen(false)}
      />
    </SafeAreaView>
  );
}

export default function App() {
  return (
    <SafeAreaProvider>
      <ThemeProvider>
        <LanguageProvider>
          <CalculatorApp />
        </LanguageProvider>
      </ThemeProvider>
    </SafeAreaProvider>
  );
}

function makeStyles(bg: string) {
  return StyleSheet.create({
    safe: {
      flex:            1,
      backgroundColor: bg,
    },
  });
}
