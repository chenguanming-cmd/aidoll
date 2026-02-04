// P_1_C_27_inside_Ul.ts
import { CSSProperties } from 'vue';

export const listStyle: CSSProperties = {
  display: 'flex',
  flexDirection: 'column',
  gap: '20px', // B-024: 20px vertical spacing
};

export const emptyTextStyle: CSSProperties = {
  // Define styles for the empty state text
  color: '#888',
  textAlign: 'center',
  padding: '20px',
};