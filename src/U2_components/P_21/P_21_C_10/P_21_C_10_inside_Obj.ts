// P_21_C_10_inside_Obj.ts
import type { CSSProperties } from 'vue';

export type NoteState = 'active' | 'missed' | 'hit' | 'success';

export interface IProps {
  id: string;
  noteState: NoteState;
  noteStyle: CSSProperties;
}
