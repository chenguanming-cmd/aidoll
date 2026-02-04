import { computed, onMounted, onUnmounted, ref } from 'vue';
import { eventBus } from '@/U7_utils/eventBus';

/**
 * 电流边框控制（音波算法版）
 * - 优先使用 audioWave/audioFreq/audioLevel 事件驱动；
 * - 没有事件时，使用极弱 idle 动画避免完全静止；
 * - 仍然提供“动态安全留边 + 扩大滤镜区域”，避免右/下被裁剪。
 */
export function useP21C16Control() {
  const viewW = 440;
  const viewH = 956;

  const strokeColor   = ref('#FB5FCA');
  const strokeColor2  = ref('#FB5FCA');
  const strokeColorSoft = ref('#FB5FCA');

  const baseFreq = ref(0.008);
  const dispScale = ref(12);

  const lvlSmooth = (() => {
    let v = 0; const atk = 0.35; const rel = 0.08;
    return (x: number) => { const t = x > v ? atk : rel; v = v + (x - v) * t; return v; };
  })();

  function levelFromWave(time: Uint8Array | Float32Array): number {
    const n = time.length || 1;
    let sum = 0, prev = 0, diffSum = 0;
    const getVal = (i: number) => {
      const x = time[i] as number;
      if (time instanceof Float32Array) return Math.max(-1, Math.min(1, x));
      return (x - 128) / 128;
    };
    for (let i = 0; i < n; i++) { const v = getVal(i); sum += v * v; if (i) diffSum += Math.abs(v - prev); prev = v; }
    const rms = Math.sqrt(sum / n);
    const hf  = (diffSum / n) * 0.9;
    let lvl = rms * 0.65 + hf * 0.55;
    return Math.pow(Math.min(1, Math.max(0, lvl)), 0.85);
  }

  function levelFromFreq(freq: Uint8Array): number {
    const n = freq.length || 1;
    let low = 0, mid = 0, high = 0;
    for (let i = 0; i < n; i++) {
      const v = freq[i] / 255;
      if (i < n * 0.15) low += v;
      else if (i < n * 0.55) mid += v;
      else high += v;
    }
    low /= (n * 0.15);
    mid /= (n * 0.40);
    high/= (n * 0.45);
    let lvl = low * 0.35 + mid * 0.55 + high * 0.75;
    return Math.pow(Math.min(1, Math.max(0, lvl)), 0.9);
  }

  let hasExternalDrive = false;
  const onAudioWave = (p: { time: Uint8Array | Float32Array }) => {
    hasExternalDrive = true;
    const lvl = lvlSmooth(levelFromWave(p.time));
    baseFreq.value = 0.006 + lvl * 0.01;
    dispScale.value = 8 + lvl * 34;
  };
  const onAudioFreq = (p: { freq: Uint8Array }) => {
    hasExternalDrive = true;
    const lvl = lvlSmooth(levelFromFreq(p.freq));
    baseFreq.value = 0.006 + lvl * 0.010;
    dispScale.value = 8 + lvl * 34;
  };
  const onAudioLevel = (level: number) => {
    hasExternalDrive = true;
    const lvl = lvlSmooth(Math.min(1, Math.max(0, level)));
    baseFreq.value = 0.006 + lvl * 0.030;
    dispScale.value = 8 + lvl * 34;
  };

  // idle 兜底
  let raf = 0, t0 = 0;
  const idle = (t: number) => {
    if (hasExternalDrive) { raf = 0; return; }
    if (!t0) t0 = t;
    const dt = (t - t0) * 0.001;
    const lvl = 0.08 + Math.sin(dt * 0.8) * 0.04;
    baseFreq.value = 0.006 + lvl * 0.010;
    dispScale.value = 8 + lvl * 26 * 0.5;
    raf = requestAnimationFrame(idle);
  };

  onMounted(() => {
    eventBus.on('audioWave', onAudioWave as any);
    eventBus.on('audioFreq', onAudioFreq as any);
    eventBus.on('audioLevel', onAudioLevel as any);
    raf = requestAnimationFrame(idle);
  });

  onUnmounted(() => {
    eventBus.off('audioWave', onAudioWave as any);
    eventBus.off('audioFreq', onAudioFreq as any);
    eventBus.off('audioLevel', onAudioLevel as any);
    if (raf) cancelAnimationFrame(raf);
    // 保险：清理待派发
    try { eventBus.clearPending('audioLevel'); } catch {}
  });

  const safePad = computed(() => Math.max(12, Math.min(56, Math.ceil(10 + dispScale.value * 0.1))));
  const inner = computed(() => {
    const p = safePad.value;
    return {
      x1: p,        y1: p,
      w1: viewW - p * 2,
      h1: viewH - p * 2,
      x2: p + 1,    y2: p + 1,
      w2: viewW - (p + 1) * 2,
      h2: viewH - (p + 1) * 2,
      x3: p + 2,    y3: p + 2,
      w3: viewW - (p + 2) * 2,
      h3: viewH - (p + 2) * 2,
      radius: 0,
    };
  });
  const filterBox = computed(() => {
    const p = safePad.value;
    return { x: -p, y: -p, w: viewW + p * 2, h: viewH + p * 2 };
  });
  const glowStyle = computed(() => ({
    background: `linear-gradient(-30deg, ${strokeColor2.value}, transparent, ${strokeColor.value})`,
  }));

  return { viewW, viewH, baseFreq, dispScale, strokeColor, strokeColor2, strokeColorSoft, safePad, inner, filterBox, glowStyle };
}
