import { IProps, IEmits } from './P_16_C_2_inside_Obj';

export function useControl(props: IProps, emit: IEmits) {
  // [FID_P16_C2_003]
  const handleSelect = () => {
    if (props.packageData && props.packageData.id) {
      emit('select', { packageId: props.packageData.id });
    }
  };
  return { handleSelect };
}