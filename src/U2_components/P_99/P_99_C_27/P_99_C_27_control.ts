import { IProps, IEmits } from './P_99_C_27_inside_Obj';



export function useControl(props: IProps, emit: IEmits) {

  const handleSearch = () => {

    emit('search', props.modelValue);

  };



  return {

    handleSearch,

  };

}