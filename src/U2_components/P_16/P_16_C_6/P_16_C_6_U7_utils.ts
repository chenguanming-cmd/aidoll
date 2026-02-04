// This file is for component-specific utilities that may interface with global U7_utils.

// For example, a utility to format large numbers could be placed here.

export function formatAmount(amount: number): string {

    if (amount >= 1000) {

        return `${(amount / 1000).toFixed(1)}k`;

    }

    return amount.toString();

}