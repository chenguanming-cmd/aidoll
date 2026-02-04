import { onMounted, onUnmounted, ref, watch } from 'vue';
import type { IEmits } from './P_21_C_7_inside_Obj';
import { buttonImages, particleImage, soundAssets } from './P_21_C_7_U6_assets';
import { eventBus } from '@/U7_utils/eventBus';

class Particle {
  x: number; y: number;
  velocity: { x: number; y: number; };
  alpha: number; friction: number; size: number;
  ctx: CanvasRenderingContext2D; image: HTMLImageElement;
  constructor(x: number, y: number, velocity: { x: number; y: number; }, ctx: CanvasRenderingContext2D, image: HTMLImageElement) {
    this.x = x; this.y = y; this.velocity = velocity; this.alpha = 1; this.friction = 0.99; this.size = Math.random() * 25 + 15; this.ctx = ctx; this.image = image;
  }
  draw() { this.ctx.save(); this.ctx.globalAlpha = this.alpha; this.ctx.translate(this.x, this.y); this.ctx.drawImage(this.image, -this.size / 2, -this.size / 2, this.size, this.size); this.ctx.restore(); }
  update() { this.velocity.x *= this.friction; this.velocity.y *= this.friction; this.x += this.velocity.x; this.y += this.velocity.y; this.alpha -= 0.015; this.draw(); }
}

type JudgeType = 'perfect' | 'good';
let audioCtx: AudioContext | null = null;
const buffers: Partial<Record<'perfect' | 'good' | 'fallback', AudioBuffer>> = {};
let masterGain: GainNode | null = null;
const fallbackEls = {
  perfect: new Audio(soundAssets.perfect),
  good: new Audio(soundAssets.good),
  fallback: new Audio(soundAssets.fallback),
};
fallbackEls.perfect.preload = 'auto';
fallbackEls.good.preload = 'auto';
fallbackEls.fallback.preload = 'auto';

async function loadBuffers() {
  try {
    if (!audioCtx) audioCtx = new (window.AudioContext || (window as any).webkitAudioContext)();
    if (!masterGain) { masterGain = audioCtx.createGain(); masterGain.gain.value = 0.95; masterGain.connect(audioCtx.destination); }
    for (const key of ['perfect', 'good', 'fallback'] as const) {
      const url = soundAssets[key];
      const resp = await fetch(url, { cache: 'force-cache' });
      const arr = await resp.arrayBuffer();
      buffers[key] = await audioCtx.decodeAudioData(arr);
    }
  } catch {}
}
function playBuffer(key: 'perfect' | 'good' | 'fallback') {
  const buf = buffers[key];
  if (audioCtx && buf && masterGain) {
    try { if (audioCtx.state === 'suspended') audioCtx.resume(); const src = audioCtx.createBufferSource(); src.buffer = buf; src.connect(masterGain); src.start(); return; } catch {}
  }
  const a = fallbackEls[key].cloneNode(true) as HTMLAudioElement; a.volume = 0.95; void a.play();
}

export function useControl(emit: IEmits) {
  const canvasRef = ref<HTMLCanvasElement | null>(null);
  const buttonImageSrc = ref<string>(buttonImages.default);
  const particles: Particle[] = [];
  const heartImg = ref<HTMLImageElement | null>(null);
  let animationFrameId: number | null = null;
  const lastJudgeSignalAt = ref<number>(-1);

  // —— 本地“爆炸效果按帧合并”：同一帧多次点击只绘制一次，降低开销 ——
  let pendingBurst = false;
  let burstX = 0, burstY = 0;

  let cachedCanvasRect: DOMRect | null = null;
  let cachedScale = 1;

  function invalidateCanvasMetrics() {
    cachedCanvasRect = null;
  }

  function ensureCanvasMetrics() {
    if (cachedCanvasRect) return;
    const canvas = resolveCanvasEl(canvasRef.value) || resolveCanvasForInit();
    if (!canvas) return;
    const rect = canvas.getBoundingClientRect();
    cachedCanvasRect = rect;
    cachedScale = rect.width > 0 ? rect.width / canvas.width : 1;
  }

  const createHeartExplosion = (x: number, y: number, ctx: CanvasRenderingContext2D) => {
    if (!heartImg.value) return;
    const particleCount = 50; const power = 6;
    for (let i = 0; i < particleCount; i++) {
      const angle = Math.random() * Math.PI * 2;
      const speed = Math.random() * power + 1;
      const velocity = { x: Math.cos(angle) * speed, y: Math.sin(angle) * speed };
      particles.push(new Particle(x, y, velocity, ctx, heartImg.value));
    }
  };

  const particleAnimate = (ctx: CanvasRenderingContext2D) => {
    animationFrameId = requestAnimationFrame(() => particleAnimate(ctx));
    ctx.clearRect(0, 0, ctx.canvas.width, ctx.canvas.height);

    // flush 合并的爆炸
    if (pendingBurst) {
      createHeartExplosion(burstX, burstY, ctx);
      pendingBurst = false;
    }

    for (let i = particles.length - 1; i >= 0; i--) { const p = particles[i]; if (p.alpha > 0) p.update(); else particles.splice(i, 1); }
  };

  function resolveCanvasEl(input: any): HTMLCanvasElement | null {
    if (!input) return null;
    if (input instanceof HTMLCanvasElement) return input;
    if (input && typeof input === 'object' && (input as any).canvas instanceof HTMLCanvasElement) return (input as any).canvas;
    if (input && typeof input === 'object' && (input as any).$el instanceof HTMLCanvasElement) return (input as any).$el;
    if (input instanceof HTMLElement && input.tagName === 'CANVAS') return input as HTMLCanvasElement;
    return null;
  }

  function resolveCanvasForInit(): HTMLCanvasElement | null {
    const fromRef = resolveCanvasEl(canvasRef.value);
    if (fromRef) return fromRef;
    const byId = document.getElementById('particleCanvas');
    if (byId instanceof HTMLCanvasElement) return byId;
    return null;
  }

  function initCanvasAndLoop(canvas: HTMLCanvasElement) {
    canvas.width = 440;
    canvas.height = 956;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    if (animationFrameId) cancelAnimationFrame(animationFrameId);
    animationFrameId = null;
    particleAnimate(ctx);
  }

  watch(canvasRef, (newCanvas) => {
    const canvas = resolveCanvasEl(newCanvas) || resolveCanvasForInit();
    if (!canvas) return;
    if (canvasRef.value !== canvas) canvasRef.value = canvas;
    const image = new Image();
    image.src = particleImage.heart;
    image.onload = () => {
      heartImg.value = image;
      const c = resolveCanvasForInit();
      if (!c) return;
      initCanvasAndLoop(c);
    };
  });

  const judgeCb = (judge: JudgeType) => {
    lastJudgeSignalAt.value = performance.now();
    if (judge === 'perfect') playBuffer('perfect'); else if (judge === 'good') playBuffer('good');
  };

  onMounted(() => {
    loadBuffers();
    eventBus.on('judgeSound', judgeCb);
    window.addEventListener('resize', invalidateCanvasMetrics, { passive: true });
    window.addEventListener('orientationchange', invalidateCanvasMetrics, { passive: true } as any);
  });

  onUnmounted(() => {
    if (animationFrameId) cancelAnimationFrame(animationFrameId);
    try { audioCtx?.close(); } catch {}
    eventBus.off('judgeSound', judgeCb);
    // 清理可能的待派发（保险）
    try { eventBus.clearPending('screenShake'); } catch {}
    window.removeEventListener('resize', invalidateCanvasMetrics as any);
    window.removeEventListener('orientationchange', invalidateCanvasMetrics as any);
  });

  const handlePress = (e: PointerEvent) => {
    const isTouchLike = e.pointerType === 'touch' || e.pointerType === 'pen';
    if (!isTouchLike && !e.isPrimary) return;
    (e.currentTarget as HTMLElement)?.setPointerCapture?.(e.pointerId);
    buttonImageSrc.value = buttonImages.pressed;
  };
  const handleVisualRelease = (_e?: PointerEvent) => { buttonImageSrc.value = buttonImages.default; };

  const handleAction = (e: PointerEvent) => {
    const isTouchLike = e.pointerType === 'touch' || e.pointerType === 'pen';
    if (!isTouchLike && !e.isPrimary) return;
    try { e.preventDefault(); } catch {}
    try { e.stopPropagation(); } catch {}

    const clickTs = performance.now();
    handlePress(e);
    emit('hit');

    // 抖动（由 eventBus 层做冷却/合并）
    eventBus.emit('screenShake', { intensity: 10, durationMs: 220, scaleAmp: 0.006 });

    // 爆炸：按帧合并
    ensureCanvasMetrics();
    if (cachedCanvasRect) {
      burstX = (e.clientX - cachedCanvasRect.left) / cachedScale;
      burstY = (e.clientY - cachedCanvasRect.top) / cachedScale;
      pendingBurst = true;
    }

    // 判定兜底音效
    if (lastJudgeSignalAt.value < clickTs) {
      Promise.resolve().then(() => {
        if (lastJudgeSignalAt.value < clickTs) playBuffer('fallback');
      });
    }
  };

  return { canvasRef, buttonImageSrc, handlePress, handleVisualRelease, handleAction };
}
