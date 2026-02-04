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

  watch(canvasRef, (newCanvas) => {
    if (!newCanvas) return;
    const image = new Image();
    image.src = particleImage.heart;
    image.onload = () => {
      heartImg.value = image;
      newCanvas.width = 440; newCanvas.height = 956;
      const ctx = newCanvas.getContext('2d');
      if (ctx) particleAnimate(ctx);
    };
  });

  const judgeCb = (judge: JudgeType) => {
    lastJudgeSignalAt.value = performance.now();
    if (judge === 'perfect') playBuffer('perfect'); else if (judge === 'good') playBuffer('good');
  };

  onMounted(() => {
    loadBuffers();
    eventBus.on('judgeSound', judgeCb);
  });

  onUnmounted(() => {
    if (animationFrameId) cancelAnimationFrame(animationFrameId);
    try { audioCtx?.close(); } catch {}
    eventBus.off('judgeSound', judgeCb);
    // 清理可能的待派发（保险）
    try { eventBus.clearPending('screenShake'); } catch {}
  });

  const handlePress = (e: PointerEvent) => {
    if (!e.isPrimary) return;
    (e.currentTarget as HTMLElement)?.setPointerCapture?.(e.pointerId);
    buttonImageSrc.value = buttonImages.pressed;
  };
  const handleVisualRelease = (_e?: PointerEvent) => { buttonImageSrc.value = buttonImages.default; };

  const handleAction = (e: PointerEvent) => {
    if (!e.isPrimary) return;

    const clickTs = performance.now();
    emit('hit');

    // 抖动（由 eventBus 层做冷却/合并）
    eventBus.emit('screenShake', { intensity: 10, durationMs: 220, scaleAmp: 0.006 });

    // 爆炸：按帧合并
    const canvas = canvasRef.value;
    if (canvas && typeof canvas.getContext === 'function') {
      const rect = canvas.getBoundingClientRect();
      const scale = rect.width / canvas.width;
      burstX = (e.clientX - rect.left) / scale;
      burstY = (e.clientY - rect.top) / scale;
      pendingBurst = true;
    }

    // 判定兜底音效
    setTimeout(() => {
      const gotJudgeThisClick = lastJudgeSignalAt.value >= clickTs;
      if (!gotJudgeThisClick) playBuffer('fallback');
    }, 0);

    handleVisualRelease(e);
  };

  return { canvasRef, buttonImageSrc, handlePress, handleVisualRelease, handleAction };
}
