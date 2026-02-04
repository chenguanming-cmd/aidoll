import { IProps, IEmits } from './P_10_C_6_inside_Obj';

import { fetchCharactersByType } from './P_10_C_6_U10_service';



export function useControl(props: IProps, emit: IEmits) {

  const handleClick = () => {

    emit('click');

    fetchCharactersByType('Rare');

  };



  return {

    handleClick,

  };

}