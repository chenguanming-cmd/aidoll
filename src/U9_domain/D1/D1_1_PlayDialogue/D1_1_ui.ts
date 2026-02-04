import { useS2_1Store as useStoryDataStore } from '@/U4_stores/S_104';
import type { ICue } from '../../D1_story_types';

export function getUIUpdate(cue: ICue) {
  const dataStore = useStoryDataStore(); 
  const charInfo = dataStore.getCharacterInfo(cue.characterId);
  
  const uiUpdate: any = {
    storyImage: { src: cue.shotImage, visible: true }
  };
  
  if (!charInfo) return uiUpdate;

  // ✨ KEY CHANGE: If the character is the player, do NOT return a dialogue update.
  // The dialogue bubble will be shown later, after the button is clicked.
  if (charInfo.type === '玩家') {
    return uiUpdate; // Only update the background, etc.
  }

  const dialoguePayload = {
    name: charInfo.name,
    text: cue.text,
    imageUrl: cue.emotionImage,
  };

  switch (charInfo.type) {
    case '女主角':
      uiUpdate.heroineDialogue = { dialogue: dialoguePayload, visible: true };
      uiUpdate.isBlushingEffectVisible = true;
      break;
    case '反派':
      uiUpdate.antagonistDialogue = { dialogue: dialoguePayload, visible: true };
      break;
    case 'narrator':
      uiUpdate.narratorDialogue = { text: cue.text, visible: true };
      break;
    default:
      uiUpdate.antagonistDialogue = { dialogue: dialoguePayload, visible: true };
  }
  
  return uiUpdate;
}