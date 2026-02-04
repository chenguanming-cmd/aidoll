// P_1_C_30_U7_utils.ts
// Defines the props interface for the matched library component CL_62 (Text).
export interface CL_62_Props {
  type?: 'primary' | 'success' | 'info' | 'warning' | 'danger' | '';
  size?: 'large' | 'default' | 'small' | '';
  truncated?: boolean;
  lineClamp?: string | number;
  tag?: string;
}