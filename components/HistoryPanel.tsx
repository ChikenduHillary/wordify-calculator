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
import { H_PAD } from '../constants/layout';
import type { Theme } from '../constants/theme';
import type { HistoryEntry } from '../hooks/useCalculator';

interface HistoryPanelProps {
  visible:         boolean;
  history:         HistoryEntry[];
  onClose:         () => void;
  onLoad:          (entry: HistoryEntry) => void;
  onClearHistory:  () => void;
}

export function HistoryPanel({
  visible,
  history,
  onClose,
  onLoad,
  onClearHistory,
}: HistoryPanelProps) {
  const { theme } = useTheme();
  const styles = useMemo(() => makeStyles(theme), [theme]);

  const handleLoad = (entry: HistoryEntry): void => {
    onLoad(entry);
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
          {/* Header */}
          <View style={styles.sheetHeader}>
            <Text style={styles.title}>History</Text>
            <View style={styles.headerRight}>
              {history.length > 0 && (
                <TouchableOpacity onPress={onClearHistory} hitSlop={10} style={styles.clearBtn}>
                  <Text style={styles.clearText}>Clear</Text>
                </TouchableOpacity>
              )}
              <TouchableOpacity onPress={onClose} hitSlop={10} style={styles.closeBtn}>
                <Ionicons name="close" size={22} color={theme.exprText} />
              </TouchableOpacity>
            </View>
          </View>

          {/* Handle bar */}
          <View style={styles.handle} />

          {history.length === 0 ? (
            <View style={styles.empty}>
              <Ionicons name="calculator-outline" size={48} color={theme.exprText} />
              <Text style={styles.emptyText}>No history yet</Text>
            </View>
          ) : (
            <FlatList
              data={history}
              keyExtractor={item => item.id}
              contentContainerStyle={styles.list}
              ItemSeparatorComponent={() => <View style={styles.separator} />}
              renderItem={({ item }) => (
                <TouchableOpacity
                  onPress={() => handleLoad(item)}
                  activeOpacity={0.7}
                  style={styles.entry}
                >
                  <Text style={styles.entryExpr} numberOfLines={1} ellipsizeMode="head">
                    {item.expression}
                  </Text>
                  <Text style={styles.entryResult}>{item.result}</Text>
                  <Text style={styles.entryWords} numberOfLines={2}>
                    {item.words}
                  </Text>
                </TouchableOpacity>
              )}
            />
          )}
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
      backgroundColor: t.historyBg,
      borderTopLeftRadius:  24,
      borderTopRightRadius: 24,
      maxHeight:       '75%',
      paddingBottom:   40,
    },
    handle: {
      width:           40,
      height:          4,
      borderRadius:    2,
      backgroundColor: t.historyBorder,
      alignSelf:       'center',
      marginBottom:    8,
    },
    sheetHeader: {
      flexDirection:   'row',
      alignItems:      'center',
      paddingHorizontal: H_PAD,
      paddingTop:      20,
      paddingBottom:   8,
    },
    title: {
      flex:          1,
      fontSize:      18,
      fontWeight:    '600',
      color:         t.digitText,
      letterSpacing: 0.5,
    },
    headerRight: {
      flexDirection:  'row',
      alignItems:     'center',
      gap:            16,
    },
    clearBtn: {
      padding: 4,
    },
    clearText: {
      fontSize:   14,
      color:      t.errorText,
      fontWeight: '500',
    },
    closeBtn: {
      padding: 4,
    },
    list: {
      paddingHorizontal: H_PAD,
    },
    separator: {
      height:          1,
      backgroundColor: t.historyBorder,
      marginVertical:  2,
    },
    entry: {
      paddingVertical: 14,
    },
    entryExpr: {
      fontSize:  13,
      color:     t.exprText,
      marginBottom: 2,
    },
    entryResult: {
      fontSize:   28,
      fontWeight: '300',
      color:      t.displayText,
      marginBottom: 2,
    },
    entryWords: {
      fontSize:  12,
      color:     t.exprText,
      fontStyle: 'italic',
    },
    empty: {
      alignItems:  'center',
      paddingTop:  60,
      paddingBottom: 80,
      gap:         16,
    },
    emptyText: {
      fontSize: 16,
      color:    t.exprText,
    },
  });
}
