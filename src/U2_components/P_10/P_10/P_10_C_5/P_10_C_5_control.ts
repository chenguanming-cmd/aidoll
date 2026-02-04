import { IProps, IEmits } from './P_10_C_5_inside_Obj';

import { fetchCharactersByType } from './P_10_C_5_U10_service';



export function useControl(props: IProps, emit: IEmits) {

  const handleClick = () => {

    emit('click');

    fetchCharactersByType('Normal');

  };



  return {

    handleClick,

  };

}