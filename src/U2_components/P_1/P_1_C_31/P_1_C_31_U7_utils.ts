// P_1_C_31_U7_utils.ts
// Defines the props interface for the matched library component CL_61 (Tag).
export interface CL_61_Props {
  type?: 'primary' | 'success' | 'info' | 'warning' | 'danger';
  closable?: boolean;
  disableTransitions?: boolean;
  hit?: boolean;
  color?: string;
  size?: 'large' | 'default' | 'small';
  effect?: 'dark' | 'light' | 'plain';
  round?: boolean;
}