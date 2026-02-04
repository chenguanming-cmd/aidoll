// P_1_C_28_U5_router.ts
import { appNavigate } from '../../../U5_router/U5_router';

/**
 * Navigates to the chat room for a specific character.
 * This fulfills the navigation rule defined in P_1_C_28_Router.yaml
 * and behavior B-025 in P_1_C_28_Control.yaml.
 * @param characterId The ID of the character to navigate to.
 */
export function navigateToCharacterChat(characterId: string) {
  // The exact target page ID is not specified, so we construct a plausible route.
  // The target page would be the character's chat room.
  if (characterId) {
    appNavigate(`character_chat/${characterId}`);
  }
}
