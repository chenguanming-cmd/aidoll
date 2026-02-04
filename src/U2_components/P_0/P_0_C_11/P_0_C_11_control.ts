import { IProps, IEmits } from './P_0_C_11_inside_Obj';
import { IState } from './P_0_C_11_inside_State';

// 移除 import { handleTwitterLogin } from './P_0_C_11_U9_domain';

export function useControl(props: IProps, emit: IEmits, state: IState) {
  const handleClick = async (event: MouseEvent) => {
    if (props.disabled || state.isLoading) {
      return;
    }
    // 仅发出事件
    emit('click', event);
  };

  return {
    handleClick,
  };
}