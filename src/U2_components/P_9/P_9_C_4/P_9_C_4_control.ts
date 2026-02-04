import { IItemClickPayload } from './P_9_C_4_inside_Obj';

export function useControl(props: any, emit: (event: 'itemClick', payload: IItemClickPayload) => void) {
  
  const handleChildClick = (characterId: string) => {
    const payload: IItemClickPayload = {
      characterId: characterId,
      filterType: props.filterType,
    };
    emit('itemClick', payload);
  };

  return {
    handleChildClick,
  };
}