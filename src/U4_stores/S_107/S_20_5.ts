// U4_store/S_107/S_20_5.ts
import { defineStore } from 'pinia';
import type { RenderOutput } from '../../U9_domain/D2_common_types';

interface RenderState {
  output: RenderOutput | null;
}

export const useS20_5Store = defineStore('S_20_5', {
  state: (): RenderState => ({
    output: null,
  }),
  actions: {
    /**
     * 设置最终渲染产物的元数据
     * @param output - 渲染产物对象
     */
    setRenderOutput(output: RenderOutput) {
      this.output = output;
    },
    clearRenderOutput() {
      this.output = null;
    },
  },
  getters: {
    /**
     * 获取视频文件路径
     */
    videoUrl: (state): string | null => {
      // 在Web环境中，路径需要转换为可访问的URL
      // 此处仅为示例
      return state.output ? `file://${state.output.filePath}` : null;
    },
  },
});