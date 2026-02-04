<template>
  <div class="page-container">
    <!-- ✅ 合并 pageStyle 与 shakeStyle，避免覆盖缩放 -->
    <div id="P_21_E_0" :style="[pageStyle, shakeStyle]">
      <P_21_C_1 />
      <P_21_C_6 />
      <P_21_C_11 />
      <P_21_C_20 />
	  <P_21_C_21 />
	  <P_21_C_22 :fullscreen-target="'.page-container'" />
    </div>
  </div>
</template>

<script lang="ts" setup>
import { onMounted, onUnmounted, nextTick, ref } from 'vue';
import { useViewportScaler } from '@/U7_utils/Z_1';
import { initHeartBurst } from '@/U7_utils/P_21/HeartBurst';
import { P21Config } from '@/U8_config/P_21.js';
import { eventBus } from '@/U7_utils/eventBus';
import { getDefaultContext } from '@/U9_domain/DC/core/ContextProvider';
import P_21_C_20 from '@/U2_components/P_21/P_21_C_20/P_21_C_20.vue'; 
import P_21_C_1 from '@/U2_components/P_21/P_21_C_1/P_21_C_1.vue';
import P_21_C_6 from '@/U2_components/P_21/P_21_C_6/P_21_C_6.vue';
import P_21_C_11 from '@/U2_components/P_21/P_21_C_11/P_21_C_11.vue';
import P_21_C_21 from '@/U2_components/P_21/P_21_C_21/P_21_C_21.vue';
import P_21_C_22 from '@/U2_components/P_21/P_21_C_22/P_21_C_22.vue';
const { pageStyle } = useViewportScaler(440, 956);

/** ✅ 抖动样式独立对象（不覆盖 pageStyle 的缩放） */
const shakeStyle = ref<Record<string, string>>({});

/** =========================
 *  抖动触发节流/替换策略
 *  =========================
 *  'cooldown'：触发后进入冷却期，默认 1.5s 内不能再次触发
 *  'replace' ：若正在抖动则立即打断上次，再执行最新一次
 */
const SHAKE_MODE: 'cooldown' | 'replace' = 'cooldown';
const COOLDOWN_MS = 1500;

let raf = 0;          // 当前动画帧 id
let t0 = 0;           // 本轮开始时间戳
let isShaking = false;
let lastShakeAt = 0;  // 上次触发时间戳

/** ✅ 单次抖动：缩放幅度默认极小（想完全不要就传 0） */
function shakeOnce(opts: { intensity: number; durationMs: number; scaleAmp?: number }) {
  const intensity = Math.max(0, opts.intensity ?? 10);
  const duration = Math.max(60, opts.durationMs ?? 220);
  const scaleAmp = Math.max(0, opts.scaleAmp ?? 0.006); // ← 默认非常小

  cancelAnimationFrame(raf);
  t0 = performance.now();
  isShaking = true;

  const baseTransform: string = (pageStyle as any).value?.transform || '';

  const loop = () => {
    const now = performance.now();
    const elapsed = now - t0;
    const t = Math.min(1, elapsed / duration);

    // ✅ 衰减曲线（更柔和）；想更“硬朗”可改成 (1 - t) ** 0.65
    const decay = 1 - t;

    // 随机噪声位移与旋转（旋转系数 0.4，减少视觉“晕”）
    const dx = (Math.random() * 2 - 1) * intensity * decay;
    const dy = (Math.random() * 2 - 1) * intensity * decay;
    const r  = (Math.random() * 2 - 1) * intensity * 0.4 * decay; // deg

    // ✅ 放大幅度极小；若你想完全不要放大 -> 传 scaleAmp: 0
    const s = 1 + scaleAmp * decay;

    // 合并基准缩放（pageStyle）与抖动
    shakeStyle.value = {
      transform: `${baseTransform} translate3d(${dx}px, ${dy}px, 0) rotate(${r}deg) scale(${s})`,
      willChange: 'transform'
    };

    if (t < 1) {
      raf = requestAnimationFrame(loop);
    } else {
      // 收尾：恢复到基准变换
      shakeStyle.value = { transform: baseTransform, willChange: 'auto' };
      isShaking = false;
    }
  };

  raf = requestAnimationFrame(loop);
}

/** ✅ 统一触发入口：根据策略进行“冷却”或“替换”处理 */
function handleScreenShake(opts: { intensity: number; durationMs: number; scaleAmp?: number }) {
  const now = performance.now();
  const tier = getDefaultContext().deviceTier;
  const prefersReducedMotion =
    typeof window !== 'undefined' &&
    typeof window.matchMedia === 'function' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  if (prefersReducedMotion) return;

  const intensityMul = tier === 'low' ? 0.45 : tier === 'mid' ? 0.75 : 1;
  const durationMul = tier === 'low' ? 0.75 : tier === 'mid' ? 0.9 : 1;
  const scaleMul = tier === 'low' ? 0 : tier === 'mid' ? 0.6 : 1;

  const patched = {
    intensity: Math.max(0, (opts.intensity ?? 10) * intensityMul),
    durationMs: Math.max(60, (opts.durationMs ?? 220) * durationMul),
    scaleAmp: Math.max(0, (opts.scaleAmp ?? 0.006) * scaleMul),
  };

  if (SHAKE_MODE === 'cooldown') {
    // 冷却策略：COOLDOWN_MS 内拒绝再次触发
    if (now - lastShakeAt < COOLDOWN_MS) return;
    lastShakeAt = now;
    shakeOnce(patched);
    return;
  }

  if (SHAKE_MODE === 'replace') {
    // 替换策略：先干净地结束上一次，再执行最新
    if (isShaking) {
      cancelAnimationFrame(raf);
      const baseTransform: string = (pageStyle as any).value?.transform || '';
      shakeStyle.value = { transform: baseTransform, willChange: 'auto' };
      isShaking = false;
    }
    lastShakeAt = now;
    shakeOnce(patched);
    return;
  }
}

let hb: { destroy: () => void } | null = null;
onMounted(async () => {
  await nextTick();

  // 初始化心形粒子特效
  const tier = getDefaultContext().deviceTier;
  const prefersReducedMotion =
    typeof window !== 'undefined' &&
    typeof window.matchMedia === 'function' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  const mb = (P21Config as any)?.mouseBurst ?? {};
  if (!prefersReducedMotion) {
    const poolSizeBase = mb.poolSize ?? 480;
    const numHeartsBase = mb.numHearts ?? 20;
    const radiusBase = mb.sparkRadius ?? 280;
    const durationSec = (mb.duration ?? 650) / 1000;

    const poolMul = tier === 'low' ? 0.35 : tier === 'mid' ? 0.6 : 1;
    const countMul = tier === 'low' ? 0.4 : tier === 'mid' ? 0.65 : 1;
    const radiusMul = tier === 'low' ? 0.7 : tier === 'mid' ? 0.85 : 1;
    const durationMul = tier === 'low' ? 0.8 : tier === 'mid' ? 0.9 : 1;

    hb = initHeartBurst({
      containerSelector: '#P_21_E_0',
      poolSize: Math.max(80, Math.round(poolSizeBase * poolMul)),
      numHearts: Math.max(6, Math.round(numHeartsBase * countMul)),
      zIndex: mb.zIndex ?? 460,
      triggerEvent: mb.triggerEvent ?? 'pointerdown',
      radiusBase: Math.max(120, radiusBase * radiusMul),
      radiusJitter: mb.jitterRadius ?? 0.55,
      angleJitterDeg: (mb.jitterAngle ?? (Math.PI/8)) * 180 / Math.PI,
      durationSec: Math.max(0.2, durationSec * durationMul),
    });
  }

  // ✅ 监听全局抖动：改为统一入口，具备冷却/替换能力
  eventBus.on('screenShake', handleScreenShake);
});

onUnmounted(() => {
  cancelAnimationFrame(raf);
  hb?.destroy(); hb = null;
  eventBus.off('screenShake', handleScreenShake);
});
</script>

<style scoped>
.page-container {
  position: fixed;
  inset: 0;
  display: flex;
  align-items: center;
  justify-content: center;
  background-color: #000;
  overflow: hidden;
}

#P_21_E_0 {
  position: relative;
  width: 440px;
  height: 956px;
  background-color: #000;
  overflow: hidden;
  transform-origin: center center;
  will-change: transform;
  backface-visibility: hidden;
}

:deep(.game-element) {
  position: absolute;
}
</style>
