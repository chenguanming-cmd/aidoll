import { IProps, IEmits } from './P_99_C_45_inside_Obj';



export function useControl(props: IProps, emit: IEmits) {

  const handleClick = (event: MouseEvent) => {

    if (!props.disabled && !props.loading) {

      emit('click', event);

    }

  };



  return {

    handleClick,

  };

}