<template>
  <!-- 覆盖在目标容器上的画布，不拦截点击 -->
  <canvas ref="canvas" class="mouse-burst-layer"></canvas>
</template>
<script lang="ts" setup>
import { onMounted, onUnmounted, ref, nextTick } from 'vue';
import { P21Config } from '@/U8_config/P_21.js';
type Particle = {
  x: number; y: number;
  vx: number; vy: number;
  life: number; maxLife: number;
  r: number; color: string;
};
const props = withDefaults(defineProps<{
  /** 目标容器选择器（需要能选中 #P_21_E_0） */
  containerSelector?: string;
  /** 画布层级（默认比你的视频层更高） */
  zIndex?: number;
  /** 每次点击发射的粒子数量 */
  count?: number;
  /** 颜色组（默认粉色系） */
  colors?: string[];
  /** 爆炸初速度范围（px/帧） */
  speed?: { min: number; max: number };
  /** 粒子半径范围（px） */
  radius?: { min: number; max: number };
  /** 生命周期（秒） */
  lifeSec?: { min: number; max: number };
  /** 重力、阻尼、发光 */
  gravity?: number;
  damping?: number;
  glow?: boolean;
}>(), {
  containerSelector: (P21Config as any)?.mouseBurst?.containerSelector ?? '#P_21_E_0',
  zIndex: (P21Config as any)?.mouseBurst?.zIndex ?? 999,
  count: (P21Config as any)?.mouseBurst?.count ?? 48,
  colors: () => (P21Config as any)?.mouseBurst?.colors ?? ['#ff7abf', '#ff57a6', '#ff9ed1', '#ffa3c8', '#ff6fb1'],
  speed: () => (P21Config as any)?.mouseBurst?.speed ?? ({ min: 3, max: 8 }),
  radius: () => (P21Config as any)?.mouseBurst?.radius ?? ({ min: 1.6, max: 3.6 }),
  lifeSec: () => (P21Config as any)?.mouseBurst?.lifeSec ?? ({ min: 0.7, max: 1.2 }),
  gravity: (P21Config as any)?.mouseBurst?.gravity ?? 0.25,
  damping: (P21Config as any)?.mouseBurst?.damping ?? 0.985,
  glow: (P21Config as any)?.mouseBurst?.glow ?? true,
});
const canvas = ref<HTMLCanvasElement | null>(null);
let ctx: CanvasRenderingContext2D | null = null;
let raf = 0;
let last = 0;
let particles: Particle[] = [];
let dpr = Math.max(1, window.devicePixelRatio || 1);
let containerEl: HTMLElement | null = null;
let resizeObs: ResizeObserver | null = null;
function rand(min: number, max: number) { return min + Math.random() * (max - min); }
function ensureCtxAndSize() {
  if (!canvas.value || !containerEl) return false;
  const rect = containerEl.getBoundingClientRect();
  const w = Math.max(1, Math.floor(rect.width));
  const h = Math.max(1, Math.floor(rect.height));
  canvas.value.style.width = `${w}px`;
  canvas.value.style.height = `${h}px`;
  canvas.value.width = Math.floor(w * dpr);
  canvas.value.height = Math.floor(h * dpr);
  ctx = canvas.value.getContext('2d');
  if (ctx) {
    ctx.setTransform(1, 0, 0, 1, 0, 0);
    ctx.scale(dpr, dpr);
    ctx.globalCompositeOperation = props.glow ? 'lighter' : 'source-over';
  }
  canvas.value.style.zIndex = String(props.zIndex);
  return !!ctx;
}
function resizeCanvas() {
  if (!ensureCtxAndSize()) {
    console.warn('[MouseBurst] resizeCanvas: ctx/container not ready');
  }
}
function posInContainer(ev: PointerEvent) {
  if (!containerEl) return { x: 0, y: 0 };
  const rect = containerEl.getBoundingClientRect();
  const x = ev.clientX - rect.left;
  const y = ev.clientY - rect.top;
  return { x, y };
}
function emitParticlesAt(x: number, y: number) {
  const count = props.count!;
  for (let i = 0; i < count; i++) {
    const ang = Math.random() * Math.PI * 2;
    const spd = rand(props.speed!.min, props.speed!.max);
    const r = rand(props.radius!.min, props.radius!.max);
    const life = rand(props.lifeSec!.min, props.lifeSec!.max);
    const color = props.colors![Math.floor(Math.random() * props.colors!.length)];
    particles.push({
      x, y,
      vx: Math.cos(ang) * spd,
      vy: Math.sin(ang) * spd,
      life, maxLife: life,
      r, color,
    });
  }
}
function handlePointerDown(ev: PointerEvent) {
  if (!ctx) return;
  const { x, y } = posInContainer(ev);
  emitParticlesAt(x, y);
}
function tick(dt: number) {
  if (!ctx || !canvas.value) return;
  const W = canvas.value.clientWidth;
  const H = canvas.value.clientHeight;
  ctx.clearRect(0, 0, W, H);
  const gravity = props.gravity!;
  const damping = props.damping!;
  particles = particles.filter(p => {
    p.life -= dt;
    if (p.life <= 0) return false;
    p.vx *= damping;
    p.vy = p.vy * damping + gravity;
    p.x += p.vx;
    p.y += p.vy;
    const alpha = Math.max(0, p.life / p.maxLife);
    ctx!.beginPath();
    ctx!.globalAlpha = Math.min(1, 0.25 + alpha);
    ctx!.fillStyle = p.color;
    ctx!.arc(p.x, p.y, p.r, 0, Math.PI * 2);
    ctx!.fill();
    return true;
  });
}
function loop(ts: number) {
  if (!last) last = ts;
  const dt = Math.min((ts - last) / 1000, 0.05);
  last = ts;
  tick(dt);
  raf = requestAnimationFrame(loop);
}
onMounted(async () => {
  await nextTick();
  containerEl = document.querySelector(props.containerSelector!) as HTMLElement | null;
  // 兜底：选不到容器就用画布的父节点
  if (!containerEl && canvas.value?.parentElement) {
    console.warn('[MouseBurst] container not found. Fallback to canvas parent.');
    containerEl = canvas.value.parentElement as HTMLElement;
  }
  if (!containerEl || !canvas.value) {
    console.error('[MouseBurst] mount failed: container/canvas not ready.', { containerEl, canvas: !!canvas.value });
    return;
  }
  // 画布绝对覆盖容器
  const style = canvas.value.style;
  style.position = 'absolute';
  style.inset = '0';
  style.pointerEvents = 'none';
  if (!ensureCtxAndSize()) return;
  // 关键：容器捕获阶段监听，绕过子组件 stopPropagation
  containerEl.addEventListener('pointerdown', handlePointerDown, { passive: true, capture: true });
  // 兜底：window 也监听（比如容器外点击后马上移入）
  window.addEventListener('pointerdown', handlePointerDown, { passive: true, capture: true });
  // 跟随容器尺寸变化
  resizeObs = new ResizeObserver(() => resizeCanvas());
  resizeObs.observe(containerEl);
  raf = requestAnimationFrame(loop);
  console.log('[MouseBurst] mounted ok.');
});
onUnmounted(() => {
  if (raf) cancelAnimationFrame(raf);
  raf = 0;
  if (containerEl) {
    containerEl.removeEventListener('pointerdown', handlePointerDown, { capture: true } as any);
    if (resizeObs) resizeObs.unobserve(containerEl);
  }
  window.removeEventListener('pointerdown', handlePointerDown, { capture: true } as any);
  resizeObs = null;
  containerEl = null;
});
</script>
<style scoped>
.mouse-burst-layer {
  position: absolute;
  inset: 0;
  pointer-events: none; /* 不拦截点击 */
}
</style>
