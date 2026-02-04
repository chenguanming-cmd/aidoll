import { createSupportTicket } from './P_15_C_6_U3_api';

import { SupportRequest } from './P_15_C_6_U9_domain';



/**

 * Service function to handle the business logic of requesting support for an order.

 * It acts as an intermediary between the component's control logic and the API layer.

 * @param orderId - The ID of the order needing support.

 */

export async function requestSupportForOrder(orderId: string) {

  try {

    const supportRequest = new SupportRequest(orderId);

    

    const apiPayload = {

      orderId: supportRequest.orderId,

      sourceComponentId: supportRequest.source,

    };

    

    const response = await createSupportTicket(apiPayload);

    console.log('Support ticket created successfully:', response);

    return response;

  } catch (error) {

    console.error('Failed to request support for order:', error);

    // Handle or throw the error as appropriate for the application's error strategy.

  }

}