// P_1_C_30_U9_domain.ts
import { getCharacterListAPI } from "./P_1_C_30_U3_api";

// Domain Service: Character
// This file abstracts business logic. Although this component doesn't call it directly,
// the mapping in P_1_C_30_Domain.yaml indicates its relevance in the broader context.

/**
 * Fetches the list of characters.
 * @returns {Promise<any[]>} A promise that resolves to the list of characters.
 */
export async function getCharacterList(): Promise<any[]> {
  try {
    const characters = await getCharacterListAPI();
    return characters;
  } catch (error) {
    console.error("Domain Error: Failed to get character list.", error);
    return [];
  }
}