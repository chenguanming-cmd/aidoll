import { IEmits } from './P_13_C_1_inside_Obj';

export function useControl(props: any, emit: IEmits) {
  const handleMessageSelect = (messageId: string) => {
    emit('selectMessage', { messageId });
  };
  return { handleMessageSelect };
}