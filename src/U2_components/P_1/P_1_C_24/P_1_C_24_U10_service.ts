import { useApi } from './P_1_C_24_U3_api';
import { useStore } from './P_1_C_24_U4_store';

export function useService() {
  const { getCharacterList } = useApi();
  const { setCharacters } = useStore();

  const fetchCharacterList = async () => {
    try {
      const data: any = await getCharacterList();
      setCharacters(data.characters);
      return data.characters;
    } catch (error) {
      console.error('Failed to fetch character list:', error);
      return null;
    }
  };

  return {
    fetchCharacterList,
  };
}