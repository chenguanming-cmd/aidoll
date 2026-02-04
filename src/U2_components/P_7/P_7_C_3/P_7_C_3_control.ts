import { IEmits } from './P_7_C_3_inside_Obj';

export function useControl(emit: IEmits) {
  const handleClick = (evt: MouseEvent) => {
    // [Fix] 移除内部 API 调用，统一由 Page -> Store 处理
    emit('click', evt);
  };

  return {
    handleClick,
  };
}