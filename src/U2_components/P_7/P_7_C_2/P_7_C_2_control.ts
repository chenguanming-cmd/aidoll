import { IEmits, IMenuItem } from './P_7_C_2_inside_Obj';



export function useControl(emit: IEmits) {

  const handleItemClick = (item: IMenuItem) => {

    emit('select', { id: item.id, data: item });

  };



  return {

    handleItemClick,

  };

}