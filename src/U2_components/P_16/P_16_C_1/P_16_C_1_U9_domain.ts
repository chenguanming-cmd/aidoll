// This file contains definitions and logic related to the component's business domain.

// Domain: Store Management



/**

 * Represents a product package in the store management domain.

 * This class can contain business logic related to the package itself.

 */

export class ProductPackage {

  public readonly id: string;

  public readonly name: string;

  public readonly price: number;

  public readonly description: string;



  constructor(data: { id: string; name: string; price: number; description: string }) {

    if (!data.id || !data.name || data.price < 0) {

      throw new Error('Invalid product package data');

    }

    this.id = data.id;

    this.name = data.name;

    this.price = data.price;

    this.description = data.description;

  }



  /**

   * Returns the formatted price string.

   * @param currencySymbol The currency symbol to use, e.g., '$'.

   * @returns A formatted price string like '$9.99'.

   */

  getFormattedPrice(currencySymbol: string = '$'): string {

    return `${currencySymbol}${this.price.toFixed(2)}`;

  }

}