// U4_store/S_107/S_20_1.ts
import { defineStore } from 'pinia';
import type { ResourceManifest, BeatData } from '../../U9_domain/D2_common_types';

interface ResourceState {
  manifest: ResourceManifest | null;
  beats: BeatData[];
}

export const useS20_1Store = defineStore('S_20_1', {
  state: (): ResourceState => ({
    manifest: null,
    beats: [],
  }),
  actions: {
    /**
     * 设置从 Domain 层处理好的资源清单和卡点数据
     * @param payload - 包含 manifest 和 beats 的数据对象
     */
    setResources(payload: { manifest: ResourceManifest; beats: BeatData[] }) {
      this.manifest = payload.manifest;
      this.beats = payload.beats;
    },
    /**
     * 清空资源
     */
    clearResources() {
      this.$reset();
    },
  },
  getters: {
    /**
     * 检查资源是否已加载
     */
    hasResources: (state) => !!state.manifest && state.beats.length > 0,
    /**
     * 获取所有图片资源，按图层分类
     */
    images: (state) => state.manifest?.images,
    /**
     * 获取音乐资源
     */
    music: (state) => state.manifest?.music,
  },
});

