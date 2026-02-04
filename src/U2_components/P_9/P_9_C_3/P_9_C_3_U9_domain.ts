// This file defines the interface with the User domain.

import { callUserCollection } from './P_9_C_3_U3_api';



export function accessUserDomain() {

  // This function acts as a gateway to the User domain services,

  // potentially adding more business logic before calling the API layer.

  return callUserCollection();

}