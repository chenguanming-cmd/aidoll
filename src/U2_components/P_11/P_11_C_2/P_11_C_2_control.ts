import { IProps, IEmits } from './P_11_C_2_inside_Obj';

export function useControl(props: IProps, emit: IEmits) {
  const handleClick = () => {
    if (props.itemData && props.itemData.id) {
      emit('select', { itemId: props.itemData.id });
    }
  };

  return {
    handleClick,
  };
}