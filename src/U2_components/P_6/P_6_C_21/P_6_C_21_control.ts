import { IProps, IEmits } from './P_6_C_21_inside_Obj';

export function useControl(props: IProps, emit: IEmits) {
  const handleClick = () => {
    if (props.disabled) return;
    const nextVisible = props.giftPanelVisible === undefined ? true : !props.giftPanelVisible;
    emit('toggleGiftPanel', { visible: nextVisible });
  };

  return { handleClick };
}
