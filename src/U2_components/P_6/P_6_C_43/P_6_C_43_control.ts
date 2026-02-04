import { IProps, IEmits, IEmojiPayload } from './P_6_C_43_inside_Obj';



export function useControl(props: IProps, emit: IEmits) {

  const handleSelectEmoji = (payload: IEmojiPayload) => {

    emit('selectEmoji', payload);

  };



  return {

    handleSelectEmoji,

  };

}