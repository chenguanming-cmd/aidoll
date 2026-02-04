import { IProps, IEmits } from './P_6_C_28_inside_Obj';

export function useControl(props: IProps, emit: IEmits) {
  const handleSendMessage = (text: string) => {
    emit('sendMessage', { text });
  };

  const handleClose = () => {
    emit('close');
  };

  return {
    handleSendMessage,
    handleClose,
  };
}