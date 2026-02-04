import { processPayment, updateUserAccount } from './P_16_C_10_U3_api';

import { PurchaseTransaction } from './P_16_C_10_U9_domain';

import { useCurrentUser } from './P_16_C_10_U4_store';



/**

 * High-level service function to orchestrate the purchase process.

 * @param packageId The ID of the package to be purchased.

 * @returns An object indicating the outcome of the transaction.

 */

export async function initiatePurchase(packageId: string): Promise<{ success: boolean; transaction?: PurchaseTransaction }> {

  const { getCurrentUserId } = useCurrentUser();

  const userId = getCurrentUserId();



  if (!userId) {

    console.error("Purchase Service: User is not authenticated.");

    return { success: false };

  }



  const transaction = new PurchaseTransaction(packageId, userId);



  try {

    // Step 1: Process payment

    const paymentResult = await processPayment({ packageId, userId });



    if (!paymentResult.success) {

      transaction.fail();

      throw new Error(`Payment failed for transaction ${paymentResult.transactionId}`);

    }



    // Step 2: Update user account with the purchase

    const accountUpdateResult = await updateUserAccount({ userId, packageId });



    if (!accountUpdateResult.success) {

      // Here, you would need a compensation transaction (e.g., refund)

      console.error("Critical Error: Payment succeeded but account update failed.");

      transaction.fail();

      throw new Error('Account update failed after successful payment.');

    }



    transaction.complete(paymentResult.transactionId);

    console.log('Purchase successful:', transaction);

    return { success: true, transaction };



  } catch (error) {

    console.error('Purchase initiation failed:', error);

    return { success: false, transaction };

  }

}