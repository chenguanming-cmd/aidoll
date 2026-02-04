import { useDomain } from './P_6_C_7_U9_domain';
import { useApi } from './P_6_C_7_U3_api';
import { useStoreHooks } from './P_6_C_7_U4_store';

// Placeholder for the Chat service based on P_6_C_7_Domain.yaml
export function useChatService() {
  const { handleAffinityChange } = useDomain();
  const { PostUserMessage, GiveCharacterGift } = useApi();
  const { sendMessage: dispatchSendMessage, giveGift: dispatchGiveGift } = useStoreHooks();

  const sendMessage = async (message: string) => {
    const response = await PostUserMessage({ message });
    if (response.success) {
      handleAffinityChange(2); // As per Behavior B-062
      dispatchSendMessage({ message });
    }
  };

  const giveGift = async (giftId: string, giftValue: number) => {
    const response = await GiveCharacterGift({ giftId });
    if (response.success) {
      handleAffinityChange(giftValue); // As per Behavior B-062
      dispatchGiveGift({ giftId });
    }
  };

  return {
    sendMessage,
    giveGift,
  };
}