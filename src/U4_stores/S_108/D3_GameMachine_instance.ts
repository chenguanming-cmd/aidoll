// U4_stores/S_108/D3_GameMachine_instance.ts
/**
 * 创建、配置并导出一个全局唯一的 GameMachine 实例。
 * 这是连接 Domain 层和 Store 层的核心。
 */
import { GameMachine } from '@/U9_domain/D3_GameMachine';
import type { GameState } from '@/U9_domain/D3_game_types';

// 导入所有事件处理器的核心逻辑
import { D3_1_core } from '@/U9_domain/D3/D3_1_SequenceStarted/D3_1_core';
import { D3_2_core } from '@/U9_domain/D3/D3_2_ItemPlaybackStarted/D3_2_core';
import { D3_3_core } from '@/U9_domain/D3/D3_3_MaskProgressAdvanced/D3_3_core';
import { D3_4_core } from '@/U9_domain/D3/D3_4_BeatJudged/D3_4_core';
import { D3_5_core } from '@/U9_domain/D3/D3_5_MaskStageCompleted/D3_5_core';
import { D3_6_core } from '@/U9_domain/D3/D3_6_VideoPlaybackStarted/D3_6_core';
import { D3_7_core } from '@/U9_domain/D3/D3_7_VideoPlaybackCompleted/D3_7_core';
import { D3_8_core } from '@/U9_domain/D3/D3_8_SequenceCompleted/D3_8_core';

// 定义游戏的初始状态
const initialGameState: GameState = {
  phase: 'LOADING',
  resources: { beatmap: null, sequence: [] },
  playback: { stageIndex: 0, itemIndex: 0, musicCurrentTime_ms: 0 },
  mask: null,
  performance: {
    score: 0, combo: 0, maxCombo: 0, lastJudgement: null,
    judgementCounts: { Perfect: 0, Good: 0, Miss: 0 },
  },
  vfx: { breathScale: 1.0, vibrationOffsetX: 0, vibrationOffsetY: 0 },
};

// 1. 创建状态机实例
const gameMachine = new GameMachine(initialGameState);

// 2. 注册所有事件处理器
gameMachine.register('D3_1_SequenceStarted', new D3_1_core());
gameMachine.register('D3_2_ItemPlaybackStarted', new D3_2_core());
gameMachine.register('D3_3_MaskProgressAdvanced', new D3_3_core());
gameMachine.register('D3_4_BeatJudged', new D3_4_core());
gameMachine.register('D3_5_MaskStageCompleted', new D3_5_core());
gameMachine.register('D3_6_VideoPlaybackStarted', new D3_6_core());
gameMachine.register('D3_7_VideoPlaybackCompleted', new D3_7_core());
gameMachine.register('D3_8_SequenceCompleted', new D3_8_core());


// 3. 导出单例
export { gameMachine };

// 4. 辅助函数：用于在 action 后同步所有 Pinia store 的状态
export function syncAllStores(...stores: any[]) {
    const machineState = gameMachine.getState();
    for (const store of stores) {
        // Pinia 的 $patch 可以高效地更新 store 状态
        store.$patch(machineState);
    }
}