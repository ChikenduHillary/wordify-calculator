import { Dimensions } from 'react-native';

const { width: SCREEN_W } = Dimensions.get('window');

export const H_PAD  = 20;
export const GAP    = 12;

/** Width (and default height) of a single square button. */
export const BTN    = Math.floor((SCREEN_W - H_PAD * 2 - GAP * 3) / 4);

/** Height of the tall = button — spans 2 rows including the gap between them. */
export const TALL_H = BTN * 2 + GAP;
