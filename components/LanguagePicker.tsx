import React, { useMemo } from 'react';
import {
  FlatList,
  Modal,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useTheme } from '../context/ThemeContext';
import { useLanguage } from '../context/LanguageContext';
import { LANGUAGES, type AppLanguage } from '../constants/languages';
import { H_PAD } from '../constants/layout';
import type { Theme } from '../constants/theme';

interface LanguagePickerProps {
  visible:  boolean;
  onClose:  () => void;
}

export function LanguagePicker({ visible, onClose }: LanguagePickerProps) {
  const { theme } = useTheme();
  const { language, setLanguage } = useLanguage();
  const styles = useMemo(() => makeStyles(theme), [theme]);

  const handleSelect = (lang: AppLanguage): void => {
    setLanguage(lang);
    onClose();
  };

  return (
    <Modal
      visible={visible}
      animationType="slide"
      transparent
      onRequestClose={onClose}
    >
      <View style={styles.overlay}>
        <TouchableOpacity style={styles.dismissArea} onPress={onClose} activeOpacity={1} />

        <View style={styles.sheet}>
          {/* Handle bar */}
          <View style={styles.handle} />

          {/* Header */}
          <View style={styles.sheetHeader}>
            <Text style={styles.title}>Language</Text>
            <TouchableOpacity onPress={onClose} hitSlop={10}>
              <Ionicons name="close" size={22} color={theme.exprText} />
            </TouchableOpacity>
          </View>

          <FlatList
            data={LANGUAGES}
            keyExtractor={item => item.code}
            contentContainerStyle={styles.list}
            ItemSeparatorComponent={() => <View style={styles.separator} />}
            renderItem={({ item }) => {
              const active = item.code === language.code;
              return (
                <TouchableOpacity
                  onPress={() => handleSelect(item)}
                  activeOpacity={0.7}
                  style={[styles.row, active && styles.rowActive]}
                >
                  <Text style={styles.flag}>{item.flag}</Text>
                  <View style={styles.labelGroup}>
                    <Text style={[styles.langName, active && styles.langNameActive]}>
                      {item.name}
                    </Text>
                    <Text style={styles.langCode}>{item.code}</Text>
                  </View>
                  {active && (
                    <Ionicons name="checkmark" size={20} color={theme.displayText} />
                  )}
                </TouchableOpacity>
              );
            }}
          />
        </View>
      </View>
    </Modal>
  );
}

function makeStyles(t: Theme) {
  return StyleSheet.create({
    overlay: {
      flex:            1,
      justifyContent:  'flex-end',
      backgroundColor: t.modalOverlay,
    },
    dismissArea: {
      flex: 1,
    },
    sheet: {
      backgroundColor:      t.historyBg,
      borderTopLeftRadius:  24,
      borderTopRightRadius: 24,
      paddingBottom:        40,
    },
    handle: {
      width:           40,
      height:          4,
      borderRadius:    2,
      backgroundColor: t.historyBorder,
      alignSelf:       'center',
      marginTop:       12,
      marginBottom:    4,
    },
    sheetHeader: {
      flexDirection:     'row',
      alignItems:        'center',
      paddingHorizontal: H_PAD,
      paddingTop:        12,
      paddingBottom:     8,
    },
    title: {
      flex:          1,
      fontSize:      18,
      fontWeight:    '600',
      color:         t.digitText,
      letterSpacing: 0.5,
    },
    list: {
      paddingHorizontal: H_PAD,
    },
    separator: {
      height:          1,
      backgroundColor: t.historyBorder,
    },
    row: {
      flexDirection:  'row',
      alignItems:     'center',
      paddingVertical: 14,
      gap:            14,
    },
    rowActive: {
      // subtle highlight handled by text color change
    },
    flag: {
      fontSize: 28,
      width:    36,
      textAlign: 'center',
    },
    labelGroup: {
      flex: 1,
    },
    langName: {
      fontSize:   16,
      fontWeight: '400',
      color:      t.digitText,
    },
    langNameActive: {
      color:      t.displayText,
      fontWeight: '600',
    },
    langCode: {
      fontSize: 12,
      color:    t.exprText,
      marginTop: 2,
    },
  });
}
