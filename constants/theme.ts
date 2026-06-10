export const lightTheme = {
  bg:             '#F5F0EA',
  keypadBg:       '#F5F0EA',
  btnBg:          '#EAE3D9',
  btnShadow:      '#C4BAB0',
  digitText:      '#2A2724',
  opText:         '#2A2724',
  equalsGreen:    '#2A2724',   // dark button in light mode
  equalsBtnText:  '#FFFFFF',
  displayText:    '#C49A3C',   // warm gold
  exprText:       '#ADA49A',
  errorText:      '#CC4444',
  historyBg:      '#F0EBE3',
  historyBorder:  '#DDD5C8',
  modalOverlay:   'rgba(42,39,36,0.4)',
  copyHint:       '#C49A3C',
} as const;

export const darkTheme = {
  bg:             '#1A1A1A',
  keypadBg:       '#1A1A1A',
  btnBg:          '#2C2C2E',
  btnShadow:      '#000000',
  digitText:      '#FFFFFF',
  opText:         '#FFFFFF',
  equalsGreen:    '#C49A3C',   // gold button in dark mode
  equalsBtnText:  '#1A1A1A',   // dark text on gold
  displayText:    '#C49A3C',
  exprText:       '#636366',
  errorText:      '#FF453A',
  historyBg:      '#2C2C2E',
  historyBorder:  '#3A3A3C',
  modalOverlay:   'rgba(0,0,0,0.6)',
  copyHint:       '#C49A3C',
} as const;

export interface Theme {
  bg:            string;
  keypadBg:      string;
  btnBg:         string;
  btnShadow:     string;
  digitText:     string;
  opText:        string;
  equalsGreen:   string;
  equalsBtnText: string;
  displayText:   string;
  exprText:      string;
  errorText:     string;
  historyBg:     string;
  historyBorder: string;
  modalOverlay:  string;
  copyHint:      string;
}

/** Static fallback — components that haven't migrated to useTheme() yet. */
export const T = lightTheme;
