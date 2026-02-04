// U4_store/S_107/S_20_4.ts
import { defineStore } from 'pinia';
import type { FinalFrameStream, VFXConfig } from '../../U9_domain/D2_common_types';

interface VfxState {
  appliedVfx: VFXConfig[];
  // 可以存储 FinalFrameStream 的引用，如果前端需要基于它做预览
  finalStreamRefId: string | null;
}

export const useS20_4Store = defineStore('S_20_4', {
  state: (): VfxState => ({
    appliedVfx: [],
    finalStreamRefId: null,
  }),
  actions: {
    /**
     * 设置最终应用在视频流上的特效配置
     * @param finalStream - 从 Domain 层生成的最终帧流对象
     */
    setVfxConfiguration(finalStream: FinalFrameStream) {
      this.appliedVfx = finalStream.vfxApplied;
      this.finalStreamRefId = finalStream.streamId;
    },
    clearVfxConfiguration() {
      this.$reset();
    },
  },
  getters: {
    /**
     * 获取所有高斯模糊特效配置
     */
    gaussianVfx: (state) => state.appliedVfx.filter(vfx => vfx.type === 'Gaussian'),
  },
});