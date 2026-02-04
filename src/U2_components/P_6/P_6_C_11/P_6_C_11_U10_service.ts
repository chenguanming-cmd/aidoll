import { useDomain } from './P_6_C_11_U9_domain';
import { useApi } from './P_6_C_11_U3_api';
import { useStoreHooks } from './P_6_C_11_U4_store';

// Placeholder for the Chat service based on P_6_C_11_Domain.yaml
export function useChatService() {
  const { handleGiftValueChange } = useDomain();
  const { GiveCharacterGift } = useApi();
  const { giveGift: dispatchGiveGift } = useStoreHooks();

  const giveGift = async (giftId: string, giftValue: number) => {
    const response = await GiveCharacterGift({ giftId });
    if (response.success) {
      handleGiftValueChange(giftValue); //
      dispatchGiveGift({ giftId, giftValue });
    }
  };

  return {
    giveGift,
  };
}