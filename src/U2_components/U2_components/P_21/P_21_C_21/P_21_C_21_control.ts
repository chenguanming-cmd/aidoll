import { ref, onMounted, onUnmounted } from 'vue';
import { eventBus } from '@/U7_utils/eventBus';

/**
 * 说明
 * - 自己监听 scoreAdd 来累计总分（与 P_21_C_17 使用同一事件源，避免跨组件耦合）
 * - 监听 updateProgress，当进度 >= 0.999 时弹窗；当进度回到 0 附近时重置
 */
export function useControl() {
  const visible = ref(false);
  const finalScore = ref(0);

  let shownOnce = false;
  let scoreSum = 0;

  const onScoreAdd = ({ delta, combo }: { delta: number; combo: number }) => {
    if (!delta) return;
    const mult = Math.max(1, combo);
    scoreSum += delta * mult;
    // 不直接改 finalScore，只有结束时一次性定格
  };

  const onUpdateProgress = (progress: number) => {
    // 到达结尾：只触发一次
    if (!shownOnce && progress >= 0.999) {
      shownOnce = true;
      finalScore.value = Math.max(0, Math.round(scoreSum));
      visible.value = true;
    }
    // 新一局：进度回到 0（或接近 0）时重置
    if (progress <= 0.001) {
      visible.value = false;
      shownOnce = false;
      scoreSum = 0;
      finalScore.value = 0;
    }
  };

  const close = () => { visible.value = false; };

  onMounted(() => {
    eventBus.on('scoreAdd', onScoreAdd);
    eventBus.on('updateProgress', onUpdateProgress);
  });

  onUnmounted(() => {
    eventBus.off('scoreAdd', onScoreAdd);
    eventBus.off('updateProgress', onUpdateProgress);
    try { eventBus.clearPending('updateProgress'); } catch {}
    try { eventBus.clearPending('scoreAdd'); } catch {}
  });

  return { visible, finalScore, close };
}
