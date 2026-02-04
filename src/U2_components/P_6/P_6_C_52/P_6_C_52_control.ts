// /U2_components/P_6/P_6_C_52/P_6_C_52_control.ts
import type { IProps, IEmits } from './P_6_C_52_inside_Obj';

export function useControl(_props: IProps, emit: IEmits) {
  const emitPull = () => emit('pull');
  return { emitPull };
}
