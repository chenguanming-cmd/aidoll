// This file defines the interface with the User domain.

import { fetchUserCollection as fetchUserCollectionFromApi } from './P_9_C_4_U3_api';



export function fetchUserCollectionDomain() {

  // This function acts as a gateway to the User domain services.

  return fetchUserCollectionFromApi();

}