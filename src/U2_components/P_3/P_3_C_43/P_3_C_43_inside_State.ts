import { reactive } from 'vue';
import { ToastDropItem } from './P_3_C_43_inside_Obj';

// 全局单例状态，保证任何地方调用 addDropItem 都能更新此状态
export const state = reactive({
  // 等待播放的掉落队列
  queue: [] as ToastDropItem[],
  
  // 当前屏幕上正在显示的掉落
  currentToast: null as ToastDropItem | null,
  
  // 控制 Transition 显隐
  isVisible: false,
  
  // 内部锁：是否正在处理动画流程
  isProcessing: false,
});