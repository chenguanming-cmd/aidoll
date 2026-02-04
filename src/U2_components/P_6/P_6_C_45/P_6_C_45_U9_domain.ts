import { useChatInteractionService } from './P_6_C_45_U10_service';

import { IEmoji } from './P_6_C_45_inside_Obj';



export function useCharacterDomain() {

  const { sendEmojiMessage } = useChatInteractionService();



  const sendEmoji = async (emoji: IEmoji) => {

    try {

      const response = await sendEmojiMessage(emoji);

      // console.log('Emoji sent successfully:', response);

      return response;

    } catch (error) {

      // console.error('Failed to send emoji:', error);

      throw error;

    }

  };



  return {

    sendEmoji,

  };

}