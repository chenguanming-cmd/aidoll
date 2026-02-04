// U9_domain/D1/D1_2_PlayerChoice/D1_2_ui.ts
import { useS2_1Store as useStoryDataStore } from '@/U4_stores/S_104';
import type { ICue } from '../../D1_story_types';

export function getUIUpdate(cue: ICue) {
  const dataStore = useStoryDataStore();
  const playerName = dataStore.characterConfig['R01']?.name || '你';
  return {
    playerChoice: {
      visible: true,
      playerName: playerName,
      options: cue.options || []
    }
  };
}