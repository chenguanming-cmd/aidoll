import { appNavigate } from '../../../U5_router/U5_router';



/**

 * Navigates to a generic result page after a transaction attempt.

 * @param pageName The name of the route (e.g., 'purchaseSuccess').

 * @param transactionId The ID of the transaction to display.

 */

export function navigateToPurchaseResult(pageName: string, transactionId?: string) {

  const params: { query?: { transactionId: string } } = {};

  if (transactionId) {

    params.query = { transactionId };

  }

  appNavigate(pageName, params);

}