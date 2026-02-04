<template>
  <div class="lite-mask-layer">
    <canvas ref="canvasRef" class="lite-mask-canvas"></canvas>
    <div class="lite-mask-final" :class="{ active: finalFlash }" />
  </div>
</template>
<script lang="ts" setup>
import { ref, onMounted, onUnmounted, nextTick } from 'vue';
import { eventBus } from '@/U7_utils/eventBus';

const TEAR_EVERY = 1;
const LAYERS = 6;
const PULSE_DEDUPE_MS = 120;

const defaultSources = [
  '/static/images/P_21/1.png',
  '/static/images/P_21/2.png',
  '/static/images/P_21/3.png',
  '/static/images/P_21/4.png',
  '/static/images/P_21/5.png',
  '/static/images/P_21/6.png'
];

const canvasRef = ref<HTMLCanvasElement | null>(null);
const viewW = ref(0);
const viewH = ref(0);
let ctx: CanvasRenderingContext2D | null = null;
let loadedImages: HTMLImageElement[] = [];
type Rect = { x: number; y: number; w: number; h: number };
let layerRects: Rect[] = [];
let layoutMode: 'overlay' | 'stack' | 'slices' = 'stack';

const finalFlash = ref(false);
const hitCounter = ref(0);
let resizeTimer: number | null = null;
let lastPulseAt = -Infinity;
let cleared: boolean[] = [];
let nextClearIndex = 0;

let finalTimer: number | null = null;

function resetSegmentState() {
  cleared = Array.from({ length: LAYERS }, () => false);
  nextClearIndex = 0;
}

function resizeCanvas() {
  const canvas = canvasRef.value;
  // 核心修复：确保 canvas 存在且具备 getBoundingClientRect 方法
    if (!canvas || typeof canvas.getBoundingClientRect !== 'function') {
      return false; 
    }
  const rect = canvas.getBoundingClientRect();
  const w = Math.max(1, Math.round(rect.width));
  const h = Math.max(1, Math.round(rect.height));
  viewW.value = w;
  viewH.value = h;

  const dpr = typeof window !== 'undefined' ? window.devicePixelRatio || 1 : 1;
  canvas.width = Math.max(1, Math.round(w * dpr));
  canvas.height = Math.max(1, Math.round(h * dpr));
  const c = canvas.getContext('2d');
  if (!c) return false;
  ctx = c;
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  return true;
}

function computeLayoutMode(imgs: HTMLImageElement[]) {
  const w0 = imgs[0]?.naturalWidth ?? 0;
  const h0 = imgs[0]?.naturalHeight ?? 0;
  if (!w0 || !h0) return 'slices' as const;
  const allSame =
    imgs.length === LAYERS &&
    imgs.every((img) => Math.abs((img.naturalWidth ?? 0) - w0) <= 1 && Math.abs((img.naturalHeight ?? 0) - h0) <= 1);
  return allSame ? ('overlay' as const) : ('stack' as const);
}

function computeLayerRects(w: number, h: number): Rect[] {
  if (layoutMode === 'overlay') {
    return Array.from({ length: LAYERS }, () => ({ x: 0, y: 0, w, h }));
  }

  if (layoutMode === 'stack') {
    const dims = Array.from({ length: LAYERS }, (_, i) => {
      const img = loadedImages[i];
      const iw = img?.naturalWidth ?? 0;
      const ih = img?.naturalHeight ?? 0;
      return { iw, ih };
    });

    const hasAllDims = dims.every(d => d.iw > 0 && d.ih > 0);
    if (hasAllDims) {
      let baseScale = Infinity;
      for (const d of dims) baseScale = Math.min(baseScale, w / d.iw);
      if (!Number.isFinite(baseScale) || baseScale <= 0) baseScale = 1;

      const totalH0 = dims.reduce((sum, d) => sum + d.ih * baseScale, 0);
      const extraScale = totalH0 > h ? (h / totalH0) : 1;
      const scale = baseScale * extraScale;

      const rects: Rect[] = [];
      let y = 0;
      for (let i = 0; i < LAYERS; i += 1) {
        const iw = dims[i].iw;
        const ih = dims[i].ih;
        const dw = Math.round(iw * scale);
        const dh = Math.round(ih * scale);
        const x = Math.round((w - dw) * 0.5);
        rects.push({ x, y, w: dw, h: dh });
        y += dh;
      }
      return rects;
    }
  }

  const weights = Array.from({ length: LAYERS }, (_, i) => (loadedImages[i]?.naturalHeight ? loadedImages[i].naturalHeight : 1));
  const total = weights.reduce((a, b) => a + b, 0) || 1;
  const rects: Rect[] = [];
  let y = 0;
  let acc = 0;

  for (let i = 0; i < LAYERS; i += 1) {
    const isLast = i === LAYERS - 1;
    acc += weights[i] / total;
    const y2 = isLast ? h : Math.round(h * acc);
    const segH = Math.max(0, y2 - y);
    rects.push({ x: 0, y, w, h: segH });
    y = y2;
  }

  return rects;
}

function drawCompositeVisibleLayers() {
  if (!ctx) return;
  const w = viewW.value;
  const h = viewH.value;
  if (!w || !h) return;

  ctx.clearRect(0, 0, w, h);

  ctx.save();
  ctx.globalCompositeOperation = 'source-over';
  for (let i = LAYERS - 1; i >= 0; i -= 1) {
    if (cleared[i]) continue;
    const img = loadedImages[i];
    const r = layerRects[i];
    if (!img || !r) continue;
    ctx.drawImage(img, r.x, r.y, r.w, r.h);
  }
  ctx.restore();
}

function tearNextLayer() {
  if (!ctx) return;
  if (nextClearIndex >= LAYERS) return;
  cleared[nextClearIndex] = true;
  nextClearIndex += 1;
  drawCompositeVisibleLayers();
}

function playFinalFlash() {
  if (finalFlash.value) return;
  finalFlash.value = true;
  if (finalTimer) window.clearTimeout(finalTimer);
  finalTimer = window.setTimeout(() => {
    finalFlash.value = false;
    finalTimer = null;
  }, 520);
}
function handleFinalReveal() {
  playFinalFlash();
  if (nextClearIndex >= LAYERS) {
    if (ctx) ctx.clearRect(0, 0, viewW.value, viewH.value);
  }
}

async function loadAllImages() {
  const imgs: HTMLImageElement[] = [];
  for (const src of defaultSources) {
    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.decoding = 'async';
    img.src = src;
    await new Promise<void>((resolve) => {
      if (img.complete) {
        resolve();
        return;
      }
      const done = () => resolve();
      img.addEventListener('load', done, { once: true });
      img.addEventListener('error', done, { once: true });
    });
    imgs.push(img);
  }
  loadedImages = imgs;
  layoutMode = computeLayoutMode(loadedImages);
}

function resetMask() {
  finalFlash.value = false;
  hitCounter.value = 0;
  lastPulseAt = -Infinity;
  if (finalTimer) {
    window.clearTimeout(finalTimer);
    finalTimer = null;
  }
  resetSegmentState();
  layerRects = computeLayerRects(viewW.value, viewH.value);
  drawCompositeVisibleLayers();
}
function onMaskPulse() {
  const now =
    typeof performance !== 'undefined' && typeof performance.now === 'function'
      ? performance.now()
      : Date.now();
  if (now - lastPulseAt < PULSE_DEDUPE_MS) return;
  lastPulseAt = now;

  hitCounter.value += 1;
  if (hitCounter.value % TEAR_EVERY !== 0) return;
  tearNextLayer();
}

function handleResize() {
  if (resizeTimer) window.clearTimeout(resizeTimer);
  resizeTimer = window.setTimeout(() => {
    resizeTimer = null;
    const ok = resizeCanvas();
    if (!ok) return;
    resetMask();
  }, 80);
}

onMounted(() => {
  void (async () => {
    await nextTick();
    const ok = resizeCanvas();
    if (!ok) return;
    await loadAllImages();
    resetMask();
    eventBus.usePolicy('maskPulse', { coalesce: true, cooldownMs: PULSE_DEDUPE_MS });
    eventBus.on('liteMaskReset', resetMask);
    eventBus.on('maskFinalReveal', handleFinalReveal);
    eventBus.on('maskPulse', onMaskPulse);
    window.addEventListener('resize', handleResize);
  })();
});
onUnmounted(() => {
  eventBus.off('liteMaskReset', resetMask);
  eventBus.off('maskFinalReveal', handleFinalReveal);
  eventBus.off('maskPulse', onMaskPulse);
  if (finalTimer) window.clearTimeout(finalTimer);
  if (resizeTimer) window.clearTimeout(resizeTimer);
  window.removeEventListener('resize', handleResize);
});
</script>
<style scoped>
.lite-mask-layer {
  position: absolute;
  inset: 0;
  z-index: 5;
  pointer-events: none;
}
.lite-mask-canvas {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  transform: translateZ(0);
}
.lite-mask-final {
  position: absolute;
  inset: 0;
  opacity: 0;
  pointer-events: none;
  background: radial-gradient(circle at 50% 45%, rgba(255, 255, 255, 0.55), rgba(255, 255, 255, 0) 55%);
  mix-blend-mode: screen;
  z-index: 1200;
}
.lite-mask-final.active {
  animation: lite-tear-final-flash 520ms ease forwards;
}
@keyframes lite-tear-final-flash {
  0% { opacity: 0; transform: scale(0.96); filter: blur(0); }
  40% { opacity: 1; transform: scale(1.02); filter: blur(1px); }
  100% { opacity: 0; transform: scale(1.08); filter: blur(2px); }
}
</style>
