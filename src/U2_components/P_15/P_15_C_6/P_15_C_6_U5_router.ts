// This file is used for defining interfaces with the U5_router layer.

// The primary navigation logic is handled in control.ts as per the instructions.

// This file can be used for more complex routing rules or configurations if needed.

import { appNavigate } from '../../../U5_router/U5_router';



export function navigateToSupportPageForOrder(orderId: string) {

  // Example of a more specific navigation utility

  appNavigate('supportPage', { query: { orderId } });

}