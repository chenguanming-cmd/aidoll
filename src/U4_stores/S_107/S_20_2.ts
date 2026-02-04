// U4_store/S_107/S_20_2.ts
import { defineStore } from 'pinia';
import type { Timeline } from '../../U9_domain/D2_common_types';

interface FeatureState {
  timeline: Timeline;
}

export const useS20_2Store = defineStore('S_20_2', {
  state: (): FeatureState => ({
    timeline: [],
  }),
  actions: {
    /**
     * 设置由 Domain 层生成的视频时间线
     * @param timeline - 事件数组
     */
    setTimeline(timeline: Timeline) {
      this.timeline = timeline;
    },
    /**
     * 清空时间线
     */
    clearTimeline() {
      this.timeline = [];
    },
  },
  getters: {
    /**
     * 时间线总时长
     */
    duration: (state): number => {
      if (state.timeline.length === 0) return 0;
      return Math.max(...state.timeline.map(event => event.endTime));
    },
    /**
     * 获取所有入场事件
     */
    enterEvents: (state) => state.timeline.filter(e => e.type === 'Enter'),
    /**
     * 获取所有出场事件
     */
    exitEvents: (state) => state.timeline.filter(e => e.type === 'Exit'),
  },
});