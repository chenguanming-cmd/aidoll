import { IProps, IEmits } from './P_17_C_8_inside_Obj';



export function useControl(props: IProps, emit: IEmits) {

  const handleClick = () => {

    emit('select', { membershipId: props.membershipData.id });

  };



  return {

    handleClick,

  };

}