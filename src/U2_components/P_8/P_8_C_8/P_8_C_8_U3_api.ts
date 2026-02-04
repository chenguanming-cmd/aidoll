// This file is used for defining interfaces with the U3_api layer.

import * as CharacterService from './P_8_C_8_U10_service';



export async function getCharacterGiftCount() {

  // Corresponds to behaviorId: B-211

  return await CharacterService.fetchGiftCount();

}