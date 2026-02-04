// This file is used for defining interfaces with the U3_api layer.

import * as UserCollectionService from './P_9_C_1_U10_service';



export async function getUserCollection() {

  // Corresponds to behaviorId: B-219

  return await UserCollectionService.fetchUserCollection();

}