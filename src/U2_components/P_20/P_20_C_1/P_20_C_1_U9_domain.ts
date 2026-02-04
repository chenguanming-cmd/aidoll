// U2_components/P_20/P_20_C_1/P_20_C_1_U9_domain.ts

import { MontageMachine } from '../../../U9_domain/D2_MontageMachine';
import { useS20_1Store } from '../../../U4_stores/S_107/S_20_1';
import { useS20_2Store } from '../../../U4_stores/S_107/S_20_2';
import { useS20_3Store } from '../../../U4_stores/S_107/S_20_3';
import { useS20_6Store } from '../../../U4_stores/S_107/S_20_6';

/**
 * 准备前端播放所需的数据
 * @param musicId - 要制作视频的音乐ID
 * @param basePath - 静态资源的基础路径
 */
export async function preparePlaybackEngine(musicId: string, basePath: string) {
  // 实现 IStoreManager 接口，将 Domain 层的输出连接到 Pinia Store
  const storeManager = {
    updateResourceManifest: (data) => useS20_1Store().setResources(data),
    updateTimeline: (timeline) => {
      useS20_2Store().setTimeline(timeline);
      useS20_3Store().setMotionTimeline(timeline);
    },
    // 以下方法在“预览”流程中不会被调用，可以为空
    updateBaseStream: () => {},
    updateFinalStream: () => {},
    updateRenderOutput: () => {},
    updateStatus: (status, message) => useS20_6Store().updateStatus(status, message),
  };

  const machine = new MontageMachine(storeManager);
  
  // 关键改动：调用 prepareForPreview 而不是 runFullPipeline
  await machine.prepareForPreview({ musicId, basePath });
}