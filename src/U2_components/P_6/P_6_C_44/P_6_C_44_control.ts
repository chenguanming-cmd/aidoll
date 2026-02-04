import { IProps, IEmits, IEmojiClickPayload } from './P_6_C_44_inside_Obj';



export function useControl(props: IProps, emit: IEmits) {

  const handleEmojiClick = (payload: IEmojiClickPayload) => {

    emit('selectEmoji', payload);

  };



  return {

    handleEmojiClick,

  };

}