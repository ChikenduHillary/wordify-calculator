import React, { useMemo } from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useTheme } from '../context/ThemeContext';
import { useLanguage } from '../context/LanguageContext';
import { H_PAD } from '../constants/layout';
import type { Theme } from '../constants/theme';

interface HeaderProps {
  speakAsType:         boolean;
  onOpenHistory:       () => void;
  onOpenLanguage:      () => void;
  onToggleSpeakAsType: () => void;
}

export function Header({
  speakAsType,
  onOpenHistory,
  onOpenLanguage,
  onToggleSpeakAsType,
}: HeaderProps) {
  const { theme, isDark, toggleTheme } = useTheme();
  const { language } = useLanguage();
  const styles = useMemo(() => makeStyles(theme), [theme]);

  return (
    <View style={styles.row}>
      {/* History button */}
      <TouchableOpacity onPress={onOpenHistory} hitSlop={10} style={styles.iconBtn}>
        <Ionicons name="time-outline" size={24} color={theme.digitText} />
      </TouchableOpacity>

      {/* App title */}
      <Text style={styles.title}>Wordify</Text>

      {/* Right-side controls */}
      <View style={styles.rightGroup}>
        {/* Language picker — shows current flag */}
        <TouchableOpacity onPress={onOpenLanguage} hitSlop={10} style={styles.iconBtn}>
          <Text style={styles.flag}>{language.flag}</Text>
        </TouchableOpacity>

        {/* Speak-as-type toggle */}
        <TouchableOpacity onPress={onToggleSpeakAsType} hitSlop={10} style={styles.iconBtn}>
          <Ionicons
            name={speakAsType ? 'mic' : 'mic-outline'}
            size={22}
            color={speakAsType ? theme.displayText : theme.exprText}
          />
        </TouchableOpacity>

        {/* Dark / light theme toggle */}
        <TouchableOpacity onPress={toggleTheme} hitSlop={10} style={styles.iconBtn}>
          <Ionicons
            name={isDark ? 'sunny-outline' : 'moon-outline'}
            size={22}
            color={theme.exprText}
          />
        </TouchableOpacity>
      </View>
    </View>
  );
}

function makeStyles(t: Theme) {
  return StyleSheet.create({
    row: {
      flexDirection:     'row',
      alignItems:        'center',
      paddingHorizontal: H_PAD,
      paddingTop:        16,
      paddingBottom:     4,
    },
    title: {
      flex:          1,
      textAlign:     'center',
      fontSize:      15,
      fontWeight:    '500',
      letterSpacing: 2,
      color:         t.exprText,
      textTransform: 'uppercase',
    },
    rightGroup: {
      flexDirection: 'row',
      gap:           12,
    },
    iconBtn: {
      padding: 4,
    },
    flag: {
      fontSize:   20,
      lineHeight: 26,
    },
  });
}
