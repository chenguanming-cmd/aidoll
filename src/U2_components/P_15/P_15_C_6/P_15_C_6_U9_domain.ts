// This file contains definitions and logic related to the component's business domain.

// Domain: Customer Support



/**

 * Represents the core information for a support request within the Customer Support domain.

 */

export class SupportRequest {

  public readonly orderId: string;

  public readonly requestTimestamp: Date;

  public readonly source: string = 'P_15_C_6';



  constructor(orderId: string) {

    if (!orderId) {

      throw new Error("Order ID is required to create a support request.");

    }

    this.orderId = orderId;

    this.requestTimestamp = new Date();

  }

}