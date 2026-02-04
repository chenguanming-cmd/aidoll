import { IProps, IEmits } from './P_3_C_32_inside_Obj';
export function useControl(props: IProps, emit: IEmits) {
  const handleClick = () => {
    emit('click', null);
  };

  return {
    handleClick,
  };
}
