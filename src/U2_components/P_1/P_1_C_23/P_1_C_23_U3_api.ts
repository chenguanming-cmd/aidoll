import { ref } from 'vue';

const MOCK_API_DATA = {
    characters: [
        { id: 'char1', name: 'Character One' },
        { id: 'char2', name: 'Character Two' },
    ]
};

export function useApi() {
  const getCharacterList = async () => {
    console.log('Fetching from API-004: GetCharacterList');
    return new Promise(resolve => {
        setTimeout(() => {
            resolve(MOCK_API_DATA);
        }, 500);
    });
  };

  return {
    getCharacterList,
  };
}