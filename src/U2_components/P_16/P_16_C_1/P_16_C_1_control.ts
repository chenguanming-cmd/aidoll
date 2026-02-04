import { IEmits } from './P_16_C_1_inside_Obj';

export function useControl(emit: IEmits) {
  const handleSelect = (payload: { packageId: string }) => {
    emit('select', payload);
  };
  return { handleSelect };
}