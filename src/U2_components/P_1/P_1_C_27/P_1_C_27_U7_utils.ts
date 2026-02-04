// P_1_C_27_U7_utils.ts
import { CSSProperties, StyleValue } from 'vue';

// Defines the props interface for the matched library component CL_50 (Scrollbar).
export interface CL_50_Props {
  height?: string | number;
  maxHeight?: string | number;
  native?: boolean;
  wrapStyle?: StyleValue;
  wrapClass?: string | any[];
  viewClass?: string | any[];
  viewStyle?: string | any[] | object;
  noresize?: boolean;
  tag?: string;
  always?: boolean;
  minSize?: number;
  tabindex?: string | number;
  id?: string;
  role?: string;
  ariaLabel?: string;
  ariaOrientation?: 'horizontal' | 'vertical';
}