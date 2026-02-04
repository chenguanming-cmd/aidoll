// U2_components/P_20/P_20_C_1/P_20_C_1_inside_State.ts
import { reactive } from 'vue';

// 定义每个图层的UI状态
interface LayerState {
  visible: boolean;
  src: string;
  // 更多的状态, 如动画类名等
  animationClass: string;
}

// 定义整个组件的内部UI状态
interface ComponentState {
  // P01, P02, P03 对应前景、中景、背景
  layers: {
    P01: LayerState;
    P02: LayerState;
    P03: LayerState;
  };
  audioSrc: string | null;
  isPlaying: boolean;
  isLoading: boolean;
}

// 创建一个响应式的状态对象
export const componentState = reactive<ComponentState>({
  layers: {
    P01: { visible: false, src: '', animationClass: '' }, // 前景
    P02: { visible: false, src: '', animationClass: '' }, // 中景
    P03: { visible: false, src: '', animationClass: '' }, // 背景
  },
  audioSrc: null,
  isPlaying: false,
  isLoading: false,
});