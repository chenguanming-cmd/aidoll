import { fetchProductPackages } from './P_16_C_1_U3_api';

import { ProductPackage } from './P_16_C_1_U9_domain';



/**

 * Service function to retrieve and process the available diamond packages.

 * It fetches raw data from the API and maps it to domain models.

 * @returns A promise that resolves to an array of ProductPackage instances.

 */

export async function getAvailablePackages(): Promise<ProductPackage[]> {

  try {

    const rawPackages = await fetchProductPackages();

    if (!Array.isArray(rawPackages)) {

      return [];

    }

    // Map the raw data to domain objects

    return rawPackages.map(pkg => new ProductPackage(pkg));

  } catch (error) {

    console.error('Failed to get available packages:', error);

    return []; // Return an empty array on failure

  }

}