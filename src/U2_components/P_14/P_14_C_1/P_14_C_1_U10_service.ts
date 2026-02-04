import { IMessageDetails } from './P_14_C_1_inside_Obj';



export const MessageService = {

  /**

   * Fetches the full details of a specific message.

   * @param messageId The ID of the message to fetch.

   */

  getMessageDetails(messageId: string): Promise<IMessageDetails> {

    console.log(`MessageService: Fetching details for message ${messageId}`);

    // In a real application, this would make a request to the backend.

    const mockDetails: IMessageDetails = {

      id: messageId,

      title: 'Sample Message Title',

      date: '2025-08-11 05:20:27',

      type: 'system',

      content: 'This is the detailed content of the message.',

      navigationLink: 'P_Home',

    };

    return Promise.resolve(mockDetails);

  },

};