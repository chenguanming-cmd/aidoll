import { IProps, IEmits } from './P_10_C_4_inside_Obj';

import { fetchCharacterCollection } from './P_10_C_4_U10_service';



export function useControl(props: IProps, emit: IEmits) {

  const handleClick = () => {

    emit('click');

    fetchCharacterCollection();

  };



  return {

    handleClick,

  };

}