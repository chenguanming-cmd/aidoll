import { ref, onMounted, onUnmounted } from 'vue';
import { eventBus } from '@/U7_utils/eventBus';

export function useControl() {
  const displayScore = ref(0);

  const floatAddVisible = ref(false);
  const floatMultVisible = ref(false);
  const lastAdd = ref(0);
  const lastMultiplier = ref(1);

  let raf = 0;
  function tweenScore(to: number, duration = 260) {
    cancelAnimationFrame(raf);
    const from = displayScore.value;
    const delta = to - from;
    const t0 = performance.now();
    const ease = (k: number) => 1 - Math.pow(1 - k, 3);
    const tick = () => {
      const k = Math.min(1, (performance.now() - t0) / duration);
      displayScore.value = Math.round(from + delta * ease(k));
      if (k < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
  }

  let scoreSum = 0;

  const onScoreAdd = ({ delta, combo }: { delta: number; combo: number }) => {
    if (!delta) return;
    const mult = Math.max(1, combo);
    const add = delta * mult;

    scoreSum += add;
    tweenScore(scoreSum);

    lastAdd.value = add;
    floatAddVisible.value = false;
    requestAnimationFrame(() => (floatAddVisible.value = true));

    if (mult > 1) {
      lastMultiplier.value = mult;
      floatMultVisible.value = false;
      requestAnimationFrame(() => (floatMultVisible.value = true));
    } else {
      floatMultVisible.value = false;
    }
  };

  onMounted(() => {
    eventBus.on('scoreAdd', onScoreAdd);
  });

  onUnmounted(() => {
    cancelAnimationFrame(raf);
    eventBus.off('scoreAdd', onScoreAdd);
    // 可选：清掉 scoreAdd 的待派发，避免卸载后延时落入
    try { eventBus.clearPending('scoreAdd'); } catch {}
  });

  return { displayScore, floatAddVisible, floatMultVisible, lastAdd, lastMultiplier };
}
