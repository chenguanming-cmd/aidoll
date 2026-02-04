/**
 * breath.ts
 * --- A Vue 3 composable for creating a "breathing" (scaling) animation.
 * Replaces the Tkinter-based Python implementation with requestAnimationFrame.
 */
import { ref, computed, onUnmounted, type Ref, type StyleValue } from 'vue';

// --- Configuration ---
const BREATH_ENABLE = true;
const BREATH_CYCLES = 1;
const BREATH_CYCLE_MS = 3000;
const BREATH_SCALE_MIN = 1.0;
const BREATH_SCALE_MAX = 1.1;

// Pink Edge Effect Config
const BREATH_PINK_ENABLED = true;
const BREATH_PINK_WIDTH_MIN_RATIO = 0.02;
const BREATH_PINK_WIDTH_MAX_RATIO = 0.05;
const BREATH_PINK_BLUR_RATIO = 0.5;
const BREATH_PINK_ALPHA_MIN = 0.3;
const BREATH_PINK_ALPHA_MAX = 0.7;
const BREATH_PINK_RGB = '255, 105, 180'; // Pink

// --- Easing Function ---
const easeSine = (t: number) => 0.5 * (1.0 - Math.cos(2.0 * Math.PI * t));
const lerp = (a: float, b: float, t: float) => a + (b - a) * t;

export function useBreathing(targetElement: Ref<HTMLElement | null>) {
  const isRunning = ref(false);
  const animationFrameId = ref<number | null>(null);

  const scale = ref(1);
  const pinkEffectStyle = ref({});
  
  const targetStyle = computed<StyleValue>(() => ({
    transform: `scale(${scale.value})`,
    transformOrigin: 'center center',
    transition: 'transform 16ms linear', // Smooth out frame-by-frame changes
  }));

  let startTime = 0;
  let totalDuration = 0;
  let onFinishCallback: (() => void) | null = null;
  
  const tick = (timestamp: number) => {
    if (!isRunning.value) return;

    const elapsed = timestamp - startTime;
    if (elapsed >= totalDuration) {
      stop();
      onFinishCallback?.();
      return;
    }

    const tCycle = (elapsed % BREATH_CYCLE_MS) / BREATH_CYCLE_MS;
    const eased = easeSine(tCycle);
    
    scale.value = lerp(BREATH_SCALE_MIN, BREATH_SCALE_MAX, eased);

    if (BREATH_PINK_ENABLED && targetElement.value) {
        const short = Math.min(targetElement.value.offsetWidth, targetElement.value.offsetHeight);
        const widthMin = BREATH_PINK_WIDTH_MIN_RATIO * short;
        const widthMax = BREATH_PINK_WIDTH_MAX_RATIO * short;
        const ringW = lerp(widthMin, widthMax, eased);
        const ringBlur = BREATH_PINK_BLUR_RATIO * ringW;
        const alpha = lerp(BREATH_PINK_ALPHA_MIN, BREATH_PINK_ALPHA_MAX, eased);

        pinkEffectStyle.value = {
            boxShadow: `0 0 ${ringBlur}px ${ringW}px rgba(${BREATH_PINK_RGB}, ${alpha})`,
        };
    }

    animationFrameId.value = requestAnimationFrame(tick);
  };

  const start = (options?: { cycles?: number; onFinish?: () => void }) => {
    if (!BREATH_ENABLE) {
      options?.onFinish?.();
      return;
    }
    stop(); // Ensure any previous animation is stopped
    
    const cycles = options?.cycles ?? BREATH_CYCLES;
    onFinishCallback = options?.onFinish ?? null;
    totalDuration = cycles * BREATH_CYCLE_MS;
    
    startTime = performance.now();
    isRunning.value = true;
    animationFrameId.value = requestAnimationFrame(tick);
  };

  const stop = () => {
    if (animationFrameId.value) {
      cancelAnimationFrame(animationFrameId.value);
    }
    isRunning.value = false;
    animationFrameId.value = null;
    // Reset to base state
    scale.value = 1.0;
    pinkEffectStyle.value = {};
  };

  onUnmounted(stop);

  return {
    start,
    stop,
    isRunning,
    targetStyle,
    pinkEffectStyle,
  };
}