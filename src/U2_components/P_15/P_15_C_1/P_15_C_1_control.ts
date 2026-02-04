import { IProps, IEmits } from './P_15_C_1_inside_Obj';

export function useControl(props: IProps, emit: IEmits) {
  // Logic stripped of data fetching. Now a pure UI controller.
  
  const handleRequestHelp = (payload: { orderId: string }) => {
    emit('requestHelp', payload);
  };

  return {
    handleRequestHelp,
  };
}