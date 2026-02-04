import { IProps, CardClickPayload } from './P_7_C_6_inside_Obj';

import { navigateToStoryDetail } from './P_7_C_6_U5_router';



type EmitFunction = (event: 'cardClick', payload: CardClickPayload) => void;



export function useControl(props: IProps, emit: EmitFunction) {

  const handleTopCardClick = (data: object) => {

    const payload: CardClickPayload = { cardType: 'top', data };

    emit('cardClick', payload);

    navigateToStoryDetail(data);

  };



  const handleGridCardClick = (data: object) => {

    const payload: CardClickPayload = { cardType: 'grid', data };

    emit('cardClick', payload);

    navigateToStoryDetail(data);

  };



  return {

    handleTopCardClick,

    handleGridCardClick,

  };

}