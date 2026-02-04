import { IProps, IEmits } from './P_15_C_6_inside_Obj';

export function useControl(props: IProps, emit: IEmits) {
  // [FID_P15_C6_003] Click Event Logic
  const handleClick = () => {
    // Pass the orderId back to parent (P_15_C_1 -> P_15)
    const payload = { orderId: props.orderId };
    emit('click', payload);
  };
  return { handleClick };
}