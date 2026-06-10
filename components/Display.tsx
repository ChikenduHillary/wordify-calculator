import React, { useMemo, useState } from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import * as Clipboard from 'expo-clipboard';
import { Ionicons } from '@expo/vector-icons';
import { useTheme } from '../context/ThemeContext';
import { H_PAD } from '../constants/layout';
import type { Theme } from '../constants/theme';

interface DisplayProps {
  display:    string;
  expr:       string;
  isError:    boolean;
  speechText: string;
  onRepeat:   () => void;
}

function withCommas(raw: string): string {
  if (raw === '∞' || raw === '-∞' || raw === 'Error') return raw;
  const negative = raw.startsWith('-');
  const abs = negative ? raw.slice(1) : raw;
  const [intPart, decPart] = abs.split('.');
  const formatted = intPart.replace(/\B(?=(\d{3})+(?!\d))/g, ',');
  return (negative ? '-' : '') + formatted + (decPart !== undefined ? '.' + decPart : '');
}

export function Display({ display, expr, isError, speechText, onRepeat }: DisplayProps) {
  const { theme } = useTheme();
  const styles = useMemo(() => makeStyles(theme), [theme]);
  const [copied, setCopied] = useState(false);

  const handleLongPress = async (): Promise<void> => {
    if (isError) return;
    await Clipboard.setStringAsync(display);
    setCopied(true);
    setTimeout(() => setCopied(false), 1500);
  };

  return (
    <View style={styles.container}>

      {/* ── Top: streaming speech sentence ──────────────────────────────── */}
      <View style={styles.speechArea}>
        {speechText ? (
          <View style={styles.speechRow}>
            <Text style={styles.speechText}>{speechText}</Text>
            <TouchableOpacity onPress={onRepeat} style={styles.repeatBtn} hitSlop={12}>
              <Ionicons name="volume-high-outline" size={22} color={theme.opText} />
            </TouchableOpacity>
          </View>
        ) : null}
      </View>

      {/* ── Bottom: expression line + main number ───────────────────────── */}
      <View style={styles.numberArea}>
        <Text style={styles.expr} numberOfLines={1} ellipsizeMode="head">
          {expr}
        </Text>
        <TouchableOpacity onLongPress={handleLongPress} activeOpacity={0.85} delayLongPress={400}>
          <Text
            style={[styles.number, isError && styles.numberError]}
            numberOfLines={1}
            adjustsFontSizeToFit
            minimumFontScale={0.3}
          >
            {withCommas(display)}
          </Text>
        </TouchableOpacity>
        {copied && (
          <Text style={styles.copyHint}>Copied!</Text>
        )}
      </View>

    </View>
  );
}

function makeStyles(t: Theme) {
  return StyleSheet.create({
    container: {
      flex:              1,
      paddingHorizontal: H_PAD,
    },
    speechArea: {
      flex:        1,
      justifyContent: 'flex-start',
      paddingTop:  24,
    },
    speechRow: {
      flexDirection: 'row',
      alignItems:    'flex-start',
      gap:           10,
    },
    speechText: {
      flex:          1,
      fontSize:      20,
      fontWeight:    '300',
      color:         t.displayText,
      lineHeight:    30,
      letterSpacing: 0.2,
    },
    repeatBtn: {
      paddingTop: 4,
    },
    numberArea: {
      alignItems:    'flex-end',
      paddingBottom: 28,
    },
    expr: {
      fontSize:      20,
      color:         t.exprText,
      marginBottom:  6,
      letterSpacing: 0.5,
    },
    number: {
      fontSize:      80,
      fontWeight:    '200',
      color:         t.displayText,
      letterSpacing: -3,
    },
    numberError: {
      color:    t.errorText,
      fontSize: 52,
    },
    copyHint: {
      fontSize:   12,
      color:      t.copyHint,
      marginTop:  4,
      fontWeight: '500',
    },
  });
}
