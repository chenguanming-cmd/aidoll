// U9_domain/D1/D1_1_PlayDialogue/D1_1_core.ts
import { useS3_1Store as useStoryController, useS3_2Store as useAutoplayStore } from '@/U4_stores/S_104';
import type { ICue } from '../../D1_story_types';

export async function process(cue: ICue): Promise<string | null> {
  const autoplayStore = useAutoplayStore();
  const storyController = useStoryController();

  // 1. 如果是玩家对话，并且不是2倍速自动播放
  if (cue.characterId === 'R01' && autoplayStore.autoMode !== 'x2') {
    // ✨ 通知控制器：需要玩家点击确认才能继续
    storyController.isPlayerActionRequired = true;
    return null; // 返回 null, 暂停剧情流
  }

  // 2. 如果是NPC/旁白，或者玩家在2倍速模式下
  if (autoplayStore.autoMode !== 'off') {
    const delay = autoplayStore.autoMode === 'x1' ? 2000 : 1000;
    await new Promise(resolve => setTimeout(resolve, delay));
  }
  
  // ✨ 明确返回下一句台词的ID，让控制器可以继续
  return cue.next;
}