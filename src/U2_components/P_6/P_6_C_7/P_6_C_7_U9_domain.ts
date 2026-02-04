import { ref } from 'vue';

// Placeholder for domain logic based on P_6_C_7_Domain.yaml
export function useDomain() {
  const affinity = ref(0);
  const characterLevel = ref(1);

  // This function would be called by store actions (sendMessage, giveGift)
  const handleAffinityChange = (increase: number) => {
    const newAffinity = affinity.value + increase;
    if (newAffinity >= 100) {
      characterLevel.value += 1;
      affinity.value = newAffinity - 100;
    } else {
      affinity.value = newAffinity;
    }
  };

  return {
    affinity,
    characterLevel,
    handleAffinityChange,
  };
}