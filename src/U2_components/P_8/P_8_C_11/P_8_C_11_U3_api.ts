import { CharacterService } from './P_8_C_11_U10_service';



export function getCharacterList() {

  // Corresponds to behaviorId: B-214

  return CharacterService.fetchCharacters();

}