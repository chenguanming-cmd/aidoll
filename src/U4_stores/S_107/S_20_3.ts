// U4_store/S_107/S_20_3.ts
import { defineStore } from 'pinia';
import type { Timeline } from '../../U9_domain/D2_common_types';

// 镜头运动配置与视频特征（时间线）紧密耦合。
// 在当前设计中，动画信息已包含在 TimelineEvent 中。
// 因此，此 Store 可直接复用或引用 S_20_2 的数据。
// 为保持领域层 Store 的独立性，我们在此也持有一份 Timeline 的引用。

interface MotionState {
  timeline: Timeline;
}

export const useS20_3Store = defineStore('S_20_3', {
  state: (): MotionState => ({
    timeline: [],
  }),
  actions: {
    /**
     * 设置包含镜头运动信息的时间线
     * @param timeline - 事件数组
     */
    setMotionTimeline(timeline: Timeline) {
      this.timeline = timeline;
    },
    clearMotionTimeline() {
      this.timeline = [];
    },
  },
  getters: {
    /**
     * 提取所有与动画相关的配置
     */
    allAnimations: (state) => {
      return state.timeline.map(event => ({
        startTime: event.startTime,
        endTime: event.endTime,
        layer: event.layer,
        animation: event.animation,
      }));
    },
  },
});