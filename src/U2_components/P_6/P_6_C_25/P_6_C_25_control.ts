import { IProps, IEmits } from './P_6_C_25_inside_Obj';
import { useU5Router } from './P_6_C_25_U5_router';

export function useControl(props: IProps, emit: IEmits) {
  const { navigateTo } = useU5Router();

  const handleClick = () => {
    if (!props.disabled) {
      emit('click');
      navigateTo('Favorites Page');
    }
  };

  return {
    handleClick,
  };
}