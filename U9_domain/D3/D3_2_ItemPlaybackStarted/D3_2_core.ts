// U9_domain/D3/D3_2_ItemPlaybackStarted/D3_2_core.ts
import type { GameState, MaskState, MaskStyle, Spot } from '../../D3_game_types';
import type { IEventHandler } from '../../D3_IEventHandler';

export class D3_2_core implements IEventHandler {
  handle(currentState: GameState): GameState {
    if (currentState.playback.itemIndex >= currentState.resources.sequence.length) {
      return { ...currentState, phase: 'COMPLETED' };
    }

    const stylePool: MaskStyle[] = ['spotlight', 'crosshatch', 'stripes'];
    const style = stylePool[Math.floor(Math.random() * stylePool.length)];

    // 舞台尺寸（与页面一致）
    const W = 440, H = 956;
    const minSide = Math.min(W, H);

    // ✅ 开场就放一个遮罩点，并带有速度（dx/dy），后续由前端 util 漂浮
    const firstSpot: Spot = {
      id: `spot-first-${Date.now()}`,
      cx: Math.random() * W,
      cy: Math.random() * H,
      r: minSide * (0.08 + Math.random() * 0.12), // 约 8%~20% 宽度
      dx: (Math.random() * 2 - 1),                 // -1~1，实际速度由前端乘 px/s
      dy: (Math.random() * 2 - 1),
      feather_px: 30,
    };

    const newMaskState: MaskState = {
      style,
      spots: [firstSpot], // ✅ 第一枚就存在
      crosses: [],
      activeCrossIndices: [],
      stripes: [],
      activeStripeIndices: [],
      clicksSinceLastAdvance: 0,
      clearedCount: 0,
    };

    return {
      ...currentState,
      phase: 'IMAGE_STAGE',
      mask: newMaskState,
      playback: {
        ...currentState.playback,
        musicCurrentTime_ms: 0,
      },
      performance: {
        ...currentState.performance,
        combo: 0,
        lastJudgement: null,
      },
    };
  }
}
