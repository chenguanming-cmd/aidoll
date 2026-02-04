import { useChatInteractionService } from './P_6_C_31_U10_service';



export function useCharacterDomain() {

  const { sendMessage } = useChatInteractionService();



  const interact = async (message: string) => {

    try {

      const response = await sendMessage(message);

      // console.log('Interaction successful:', response);

      return response;

    } catch (error)

    {

      // console.error('Interaction failed:', error);

      throw error;

    }

  };



  return {

    interact,

  };

}