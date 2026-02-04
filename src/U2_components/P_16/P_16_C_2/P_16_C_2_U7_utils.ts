// This file is for component-specific utilities that may interface with global U7_utils.

// For example, a utility to format currency could be defined here if not provided globally.

export function formatPrice(price: number, currency: string = '$'): string {

    return `${currency}${price.toFixed(2)}`;

}