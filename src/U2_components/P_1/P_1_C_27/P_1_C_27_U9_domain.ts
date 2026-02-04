// P_1_C_27_U9_domain.ts
import { getCharacterListAPI } from "./P_1_C_27_U3_api";
import { Character } from "./P_1_C_27_inside_State";

// Domain Service: Character
// This file abstracts the business logic for the Character domain.

/**
 * Fetches the list of unlocked characters.
 * This corresponds to the domain service 'GetCharacterList' from P_1_C_27_Domain.yaml
 * @returns {Promise<Character[]>} A promise that resolves to the list of characters.
 */
export async function getCharacterList(): Promise<Character[]> {
  try {
    const characters = await getCharacterListAPI();
    // Here you could add any business logic, data mapping, or filtering
    // before returning the data to the application layer.
    return characters;
  } catch (error) {
    console.error("Domain Error: Failed to get character list.", error);
    return []; // Return a sensible default in case of an error
  }
}