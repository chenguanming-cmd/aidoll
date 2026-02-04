import { onMounted, onUnmounted, ref, nextTick } from 'vue';
import type { IProps } from './P_21_C_18_inside_Obj';
import { eventBus } from '@/U7_utils/eventBus';

type Judge = 'perfect' | 'good';
type Particle = {
  x: number; y: number; vx: number; vy: number;
  r: number; a: number; color: string; life: number; decay: number;
};

const COLORS = ['#FF54C5','#FFAFE6','#8A5BFF','#5FFBCC','#33B6E9','#F5BB30','#E187D2'];

export function useControl(_props: IProps) {
  const canvasRef = ref<HTMLCanvasElement | null>(null);

  let ctx: CanvasRenderingContext2D | null = null;
  let raf = 0;
  const particles: Particle[] = [];
  let isUnmounted = false;

  // —— 本地合并：judge/score 同帧多次只触发一次爆炸 ——
  let pendingBurst = false;

  function isCanvasEl(el: any): el is HTMLCanvasElement {
    return !!el && typeof (el as any).getContext === 'function';
  }

  function waitForCanvas(maxMs = 2000): Promise<HTMLCanvasElement> {
    const start = performance.now();
    return new Promise((resolve, reject) => {
      const tryGet = () => {
        if (isUnmounted) return reject(new Error('component unmounted'));
        if (isCanvasEl(canvasRef.value)) return resolve(canvasRef.value);
        const byId = typeof document !== 'undefined' ? document.getElementById('P_21_E_18') : null;
        if (isCanvasEl(byId)) { canvasRef.value = byId; return resolve(byId); }
        if (performance.now() - start > maxMs) return reject(new Error('canvas not found within timeout'));
        requestAnimationFrame(tryGet);
      };
      tryGet();
    });
  }

  function resizeToCSSSize(cvs: HTMLCanvasElement) {
    const cssW = 198, cssH = 198;
    const dpr = Math.max(1, Math.min(2, window.devicePixelRatio || 1));
    cvs.width = Math.max(1, Math.round(cssW * dpr));
    cvs.height = Math.max(1, Math.round(cssH * dpr));
    const c = cvs.getContext('2d');
    if (!c) return;
    ctx = c;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.globalCompositeOperation = 'source-over';
  }

  function spawnBurst() {
    if (!ctx) return;
    const cx = 198 / 2, cy = 198 / 2;
    const N = 46;
    for (let i = 0; i < N; i++) {
      const theta = (i / N) * Math.PI * 2 + (Math.random() * 0.35 - 0.175);
      const speed = 6 + Math.random() * 5;
      particles.push({
        x: cx, y: cy,
        vx: Math.cos(theta) * speed,
        vy: Math.sin(theta) * speed,
        r: 3 + Math.random() * 3,
        a: 1,
        color: COLORS[i % COLORS.length],
        life: 1,
        decay: 0.015 + Math.random() * 0.01,
      });
    }
  }

  function tick() {
    raf = requestAnimationFrame(tick);
    if (!ctx) return;
    ctx.clearRect(0, 0, 198, 198);

    if (pendingBurst) {
      spawnBurst();
      pendingBurst = false;
    }

    for (let i = particles.length - 1; i >= 0; i--) {
      const p = particles[i];
      p.x += p.vx; p.y += p.vy;
      p.vx *= 0.92; p.vy *= 0.92;
      p.life -= p.decay; p.a = Math.max(0, p.life);

      ctx.globalAlpha = p.a;
      ctx.fillStyle = p.color;
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      ctx.fill();

      if (p.life <= 0) particles.splice(i, 1);
    }
    ctx.globalAlpha = 1;
  }

  const onJudge = (_kind: Judge) => { pendingBurst = true; };
  const onScoreAdd = () => { pendingBurst = true; };

  onMounted(async () => {
    try {
      await nextTick();
      const cvs = await waitForCanvas(2000);
      resizeToCSSSize(cvs);

      eventBus.on('judgeSound', onJudge as any);
      // @ts-ignore
      eventBus.on('scoreAdd', onScoreAdd);

      raf = requestAnimationFrame(tick);

      // 调试：window.__P21_BOOM()
      // @ts-ignore
      (window as any).__P21_BOOM = () => { pendingBurst = true; };
    } catch (e: any) {
      if (!e || e.message !== 'component unmounted') {
        console.warn('[P_21_C_18] canvas wait failed:', e);
      }
    }
  });

  onUnmounted(() => {
    isUnmounted = true;
    cancelAnimationFrame(raf);
    eventBus.off('judgeSound', onJudge as any);
    // @ts-ignore
    eventBus.off('scoreAdd', onScoreAdd);
    try { eventBus.clearPending('scoreAdd'); } catch {}
    try { eventBus.clearPending('judgeSound'); } catch {}
  });

  return { canvasRef };
}
