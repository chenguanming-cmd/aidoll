import { serviceChatInteraction } from './P_6_C_20_U10_service';

export function domainCharacterChat(payload: any) {
  // Logic for the Character domain, utilizing the chat service
  return serviceChatInteraction(payload);
}