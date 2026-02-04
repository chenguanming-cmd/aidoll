import { IEmoji } from './P_6_C_45_inside_Obj';



export function useChatInteractionService() {

  const sendEmojiMessage = async (emoji: IEmoji) => {

    // This is a mock function simulating an API call to the ChatInteraction service.

    // console.log(`Sending emoji to ChatInteraction service: ID=${emoji.id}, URL=${emoji.url}`);

    // In a real application, this would involve an HTTP request.

    return new Promise((resolve) => {

      setTimeout(() => {

        resolve({ status: 'success', sent: emoji });

      }, 500);

    });

  };



  return {

    sendEmojiMessage,

  };

}