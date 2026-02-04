import { IProps } from './P_3_C_41_inside_Obj';

// 修正：事件名和Payload类型
type EmitFunction = (event: 'optionSelected', payload: string) => void;

export function useControl(props: IProps, emit: EmitFunction) {

  const handleClick = () => {
    if (props.disabled) {
      return;
    }
    // 修正：触发 'optionSelected' 事件，只传递ID字符串
    emit('optionSelected', props.optionData.id);
  };

  return {
    handleClick,
  };
}