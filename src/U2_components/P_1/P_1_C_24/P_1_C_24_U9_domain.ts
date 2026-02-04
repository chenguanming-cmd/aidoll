import { useService } from './P_1_C_24_U10_service';

export function useDomain() {
  const { fetchCharacterList } = useService();

  const handleCharacterUnlock = async () => {
    return await fetchCharacterList();
  };

  return {
    handleCharacterUnlock,
  };
}