import React, { useRef, useMemo } from 'react';
import {
  StyleSheet,
  Text,
  TouchableOpacity,
  Animated,
} from 'react-native';
import * as Haptics from 'expo-haptics';
import { BTN, TALL_H } from '../constants/layout';
import { useTheme } from '../context/ThemeContext';
import type { Theme } from '../constants/theme';

export interface BtnProps {
  label:        string;
  onPress:      () => void;
  onLongPress?: () => void;
  opColor?:     boolean;   // kept for structural reasons — uses same text color in this theme
  equalsBg?:    boolean;
  tall?:        boolean;
}

export function Btn({ label, onPress, onLongPress, equalsBg, tall }: BtnProps) {
  const { theme } = useTheme();
  const styles    = useMemo(() => makeStyles(theme), [theme]);
  const scale     = useRef(new Animated.Value(1)).current;

  const pressIn = (): void => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    Animated.spring(scale, {
      toValue: 0.88, useNativeDriver: true, speed: 60, bounciness: 2,
    }).start();
  };

  const pressOut = (): void => {
    Animated.spring(scale, {
      toValue: 1, useNativeDriver: true, speed: 45, bounciness: 8,
    }).start();
  };

  const btnHeight = tall ? TALL_H : BTN;

  return (
    <Animated.View
      style={[
        styles.wrap,
        equalsBg && styles.wrapEquals,
        { width: BTN, height: btnHeight },
        { transform: [{ scale }] },
      ]}
    >
      <TouchableOpacity
        onPress={onPress}
        onLongPress={onLongPress}
        onPressIn={pressIn}
        onPressOut={pressOut}
        activeOpacity={0.75}
        style={[styles.btn, { height: btnHeight }, equalsBg && styles.btnEquals]}
      >
        <Text
          style={[styles.label, equalsBg && styles.equalsLabel]}
          adjustsFontSizeToFit
          numberOfLines={1}
        >
          {label}
        </Text>
      </TouchableOpacity>
    </Animated.View>
  );
}

function makeStyles(t: Theme) {
  return StyleSheet.create({
    wrap: {
      borderRadius:    18,
      backgroundColor: t.btnBg,
      shadowColor:     t.btnShadow,
      shadowOffset:    { width: 0, height: 3 },
      shadowOpacity:   0.55,
      shadowRadius:    5,
      elevation:       3,
    },
    wrapEquals: {
      backgroundColor: t.equalsGreen,
      shadowColor:     t.btnShadow,
      shadowOpacity:   0.3,
      elevation:       4,
    },
    btn: {
      justifyContent:  'center',
      alignItems:      'center',
      borderRadius:    18,
      overflow:        'hidden',
      backgroundColor: t.btnBg,
    },
    btnEquals: {
      backgroundColor: t.equalsGreen,
    },
    label: {
      fontSize:          26,
      fontWeight:        '300',
      color:             t.digitText,
      paddingHorizontal: 4,
    },
    equalsLabel: {
      color:             t.equalsBtnText,
      fontWeight:        '500',
      fontSize:          34,
      paddingHorizontal: 0,
    },
  });
}
