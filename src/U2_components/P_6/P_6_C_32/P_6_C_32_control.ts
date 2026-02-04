import { IProps, IEmits, IGiftClickPayload } from './P_6_C_32_inside_Obj';

import { IState } from './P_6_C_32_inside_State';



export function useControl(state: IState, props: IProps, emit: IEmits) {

  const handleGiftSelect = (payload: IGiftClickPayload) => {

    state.selectedGiftId = payload.giftId;

  };



  const handleSendGift = () => {

    if (state.selectedGiftId) {

      emit('sendGift', { giftId: state.selectedGiftId });

    }

  };



  return {

    handleGiftSelect,

    handleSendGift,

  };

}