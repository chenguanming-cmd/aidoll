import { MessageService } from './P_14_C_1_U10_service';



export function useMessageDetailsApi() {

  const fetchMessageDetails = (messageId: string) => {

    console.log(`API call to fetch details for message ${messageId}`);

    return MessageService.getMessageDetails(messageId);

  };



  return {

    fetchMessageDetails,

  };

}