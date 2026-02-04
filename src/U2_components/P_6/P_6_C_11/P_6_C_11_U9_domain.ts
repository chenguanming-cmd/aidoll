import { ref } from 'vue';

// Placeholder for domain logic based on P_6_C_11_Domain.yaml
// and B-065
export function useDomain() {
  const giftValue = ref(0);
  const characterLevel = ref(1);

  const handleGiftValueChange = (increase: number) => {
    const newGiftValue = giftValue.value + increase;
    if (newGiftValue >= 100) {
      characterLevel.value += 1;
      giftValue.value = newGiftValue - 100;
    } else {
      giftValue.value = newGiftValue;
    }
  };

  return {
    giftValue,
    characterLevel,
    handleGiftValueChange,
  };
}