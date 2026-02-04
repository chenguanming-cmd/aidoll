import { useService } from './P_1_C_23_U10_service';

export function useDomain() {
  const { fetchCharacterList } = useService();

  const handleCharacterUnlock = async () => {
    return await fetchCharacterList();
  };

  return {
    handleCharacterUnlock,
  };
}