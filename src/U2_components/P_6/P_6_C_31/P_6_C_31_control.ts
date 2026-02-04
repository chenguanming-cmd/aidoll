// P_6_C_31_control.ts
import { IProps, IEmits } from './P_6_C_31_inside_Obj';
import { useCharacterDomain } from './P_6_C_31_U9_domain';

export function useControl(props: IProps, emit: IEmits) {
  const { interact } = useCharacterDomain();

  const handleClick = async () => {
    if (props.disabled) return;
    await interact(props.text);              // ✅ 先等待发送
    emit('click', { text: props.text });     // ✅ 再上报点击
  };

  return { handleClick };
}
