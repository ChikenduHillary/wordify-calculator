import React, { useMemo } from 'react';
import { StyleSheet, View } from 'react-native';
import { Btn } from './Btn';
import { useTheme } from '../context/ThemeContext';
import { H_PAD, GAP } from '../constants/layout';
import type { Theme } from '../constants/theme';
import type { Operator } from '../types';

interface KeypadProps {
  onDigit:      (d: string) => void;
  onOperator:   (op: Operator) => void;
  onEquals:     () => void;
  onClear:      () => void;
  onBackspace:  () => void;
  onToggleSign: () => void;
  onDecimal:    () => void;
}

export function Keypad({
  onDigit,
  onOperator,
  onEquals,
  onClear,
  onBackspace,
  onToggleSign,
  onDecimal,
}: KeypadProps) {
  const { theme } = useTheme();
  const styles = useMemo(() => makeStyles(theme), [theme]);

  return (
    <View style={styles.panel}>

      {/* Row 1: C  ÷  ×  ⌫ */}
      <View style={styles.row}>
        <Btn label="C"  onPress={onClear}               opColor />
        <Btn label="÷"  onPress={() => onOperator('÷')} opColor />
        <Btn label="×"  onPress={() => onOperator('×')} opColor />
        <Btn label="⌫"  onPress={onBackspace} onLongPress={onClear} opColor />
      </View>

      {/* Row 2: 7  8  9  − */}
      <View style={styles.row}>
        <Btn label="7" onPress={() => onDigit('7')} />
        <Btn label="8" onPress={() => onDigit('8')} />
        <Btn label="9" onPress={() => onDigit('9')} />
        <Btn label="−" onPress={() => onOperator('−')} opColor />
      </View>

      {/* Row 3: 4  5  6  + */}
      <View style={styles.row}>
        <Btn label="4" onPress={() => onDigit('4')} />
        <Btn label="5" onPress={() => onDigit('5')} />
        <Btn label="6" onPress={() => onDigit('6')} />
        <Btn label="+" onPress={() => onOperator('+')} opColor />
      </View>

      {/* Rows 4-5:
           [ 1   2   3 | = ]
           [+/−  0   . | = ]   (= spans both rows)  */}
      <View style={styles.row}>
        <View style={styles.leftGrid}>
          <View style={styles.row}>
            <Btn label="1"   onPress={() => onDigit('1')} />
            <Btn label="2"   onPress={() => onDigit('2')} />
            <Btn label="3"   onPress={() => onDigit('3')} />
          </View>
          <View style={styles.row}>
            <Btn label="+/−" onPress={onToggleSign} />
            <Btn label="0"   onPress={() => onDigit('0')} />
            <Btn label="."   onPress={onDecimal} />
          </View>
        </View>

        {/* Tall equals key */}
        <Btn label="=" onPress={onEquals} equalsBg tall />
      </View>

    </View>
  );
}

function makeStyles(t: Theme) {
  return StyleSheet.create({
    panel: {
      backgroundColor:   t.keypadBg,
      paddingHorizontal: H_PAD,
      paddingTop:        12,
      paddingBottom:     36,
      gap:               GAP,
    },
    row: {
      flexDirection: 'row',
      gap:           GAP,
    },
    leftGrid: {
      flex: 1,
      gap:  GAP,
    },
  });
}
