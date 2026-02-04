import { IProps, IEmits } from './P_6_C_39_inside_Obj';

export function useControl(props: IProps, emit: IEmits) {
  const handleClick = () => {
    // ✅ Only emit the click event if not disabled
    if (!props.disabled) {
      emit('click', { giftId: props.giftData.id });
    }
  };

  return {
    handleClick,
  };
}