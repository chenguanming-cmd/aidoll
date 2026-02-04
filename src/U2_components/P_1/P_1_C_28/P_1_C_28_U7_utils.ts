// P_1_C_28_U7_utils.ts
import { StyleValue } from 'vue';

// Defines the props interface for the matched library component CL_12 (Card).
export interface CL_12_Props {
  header?: string;
  footer?: string;
  bodyStyle?: StyleValue;
  headerClass?: string;
  bodyClass?: string;
  footerClass?: string;
  shadow?: 'always' | 'hover' | 'never';
}