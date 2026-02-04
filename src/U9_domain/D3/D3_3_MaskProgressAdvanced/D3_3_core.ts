// U9_domain/D3/D3_3_MaskProgressAdvanced/D3_3_core.ts
import type { GameState } from '../../D3_game_types';
import type { IEventHandler } from '../../D3_IEventHandler';

// 需求：3 次仅显示完整图片（由前端淡出遮罩实现），5 次切到视频
const HITS_TO_PLAY_VIDEO = 5;

export class D3_3_core implements IEventHandler {
  handle(currentState: GameState): GameState {
    if (!currentState.mask || !currentState.resources.beatmap) {
      return currentState;
    }

    const newMask = { ...currentState.mask };

    // 命中 +1
    newMask.clearedCount++;

    newMask.spots = [];

    // 达到 5 次进入视频阶段；3 次是否展示完整图片由前端根据 clearedCount 控制遮罩淡出
    if (newMask.clearedCount >= HITS_TO_PLAY_VIDEO) {
      return { ...currentState, mask: newMask, phase: 'TRANSITION_TO_VIDEO' };
    }

    return { ...currentState, mask: newMask };
  }
}
