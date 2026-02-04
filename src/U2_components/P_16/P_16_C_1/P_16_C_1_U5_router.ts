import { appNavigate } from '../../../U5_router/U5_router';



/**

 * Navigates to the checkout page with a specific package ID.

 * @param packageId The ID of the package to purchase.

 */

export function navigateToCheckout(packageId: string) {

  appNavigate('checkout', { query: { packageId } });

}