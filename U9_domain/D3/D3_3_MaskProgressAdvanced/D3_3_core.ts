// U9_domain/D3/D3_3_MaskProgressAdvanced/D3_3_core.ts
import type { GameState, Spot } from '../../D3_game_types';
import type { IEventHandler } from '../../D3_IEventHandler';

// 需求：3 次仅显示完整图片（由前端淡出遮罩实现），5 次切到视频
const HITS_TO_PLAY_VIDEO = 5;

// 画布尺寸（与前端容器一致）
const CANVAS_W = 440;
const CANVAS_H = 956;

export class D3_3_core implements IEventHandler {
  handle(currentState: GameState): GameState {
    if (!currentState.mask || !currentState.resources.beatmap) {
      return currentState;
    }

    const newMask = { ...currentState.mask };

    // 命中 +1
    newMask.clearedCount++;

    // 新增一个随机“窥视孔”spot（带速度，供 UI rAF 循环移动）
    const minSide = Math.min(CANVAS_W, CANVAS_H);
    const r = minSide * (Math.random() * 0.12 + 0.12); // 半径 ~ 12% - 24% 的最小边
    const speed = 1.2 + Math.random() * 1.8;           // 1.2 - 3 px/帧
    const angle = Math.random() * Math.PI * 2;
    const newSpot: Spot = {
      id: `spot-${Date.now()}-${Math.floor(Math.random() * 10000)}`,
      cx: Math.random() * (CANVAS_W - 2 * r) + r,
      cy: Math.random() * (CANVAS_H - 2 * r) + r,
      r,
      dx: Math.cos(angle) * speed,
      dy: Math.sin(angle) * speed,
      feather_px: 30,
    };
    newMask.spots = [...newMask.spots, newSpot];

    // 达到 5 次进入视频阶段；3 次是否展示完整图片由前端根据 clearedCount 控制遮罩淡出
    if (newMask.clearedCount >= HITS_TO_PLAY_VIDEO) {
      return { ...currentState, mask: newMask, phase: 'TRANSITION_TO_VIDEO' };
    }

    return { ...currentState, mask: newMask };
  }
}
