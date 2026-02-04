import { IProps, IEmits, IGiftClickPayload } from './P_6_C_38_inside_Obj';



export function useControl(props: IProps, emit: IEmits) {

  const handleGiftClick = (payload: IGiftClickPayload) => {

    emit('selectGift', payload);

  };



  return {

    handleGiftClick,

  };

}