// U2_components/P_21/P_21_C_6/P_21_C_6_U7_utils.ts
import type { Ref } from 'vue';
import type { MaskState, VFXState, Spot } from '@/U9_domain/D3_game_types';
import { subscribe, type Tick } from '@/U7_utils/scheduler';

function makeSubscribable(tick: Tick) {
  let off: null | (() => void) = null;
  return {
    start() { if (!off) off = subscribe(tick); },
    stop()  { if (off) { off(); off = null; } },
    isRunning() { return !!off; }
  };
}

export function createMaskAnimator(opts: {
  maskRef: Ref<MaskState | null>;
  width: number;
  height: number;
  speed?: number;
  padding?: number;
  jitter?: number;
}) {
  const speed = opts.speed ?? 48;
  const pad = opts.padding ?? 8;
  const jitter = opts.jitter ?? 0.25;

  let accum = 0;
  const step = 1 / 30;

  return makeSubscribable((dt) => {
    accum += dt;
    if (accum < step) return;
    const iters = Math.floor(accum / step);
    accum -= iters * step;

    const mask = opts.maskRef.value;
    if (!mask || !Array.isArray(mask.spots) || mask.spots.length === 0) return;

    for (let n = 0; n < iters; n++) {
      mask.spots = mask.spots.map((s: Spot) => {
        const dx = (s as any).dx ?? ((Math.random() * 2 - 1) * 1);
        const dy = (s as any).dy ?? ((Math.random() * 2 - 1) * 1);
        let cx = s.cx + dx * speed * step;
        let cy = s.cy + dy * speed * step;

        const ndx = dx + (Math.random() * 2 - 1) * jitter;
        const ndy = dy + (Math.random() * 2 - 1) * jitter;

        const r = s.r;
        let bdx = ndx, bdy = ndy;

        if (cx - r - pad < 0) { cx = r + pad; bdx = Math.abs(ndx); }
        if (cx + r + pad > opts.width) { cx = opts.width - r - pad; bdx = -Math.abs(ndx); }
        if (cy - r - pad < 0) { cy = r + pad; bdy = Math.abs(ndy); }
        if (cy + r + pad > opts.height) { cy = opts.height - r - pad; bdy = -Math.abs(ndy); }

        return { ...s, cx, cy, dx: bdx, dy: bdy } as Spot;
      });
    }
  });
}

export function createBreath(opts: {
  base?: number;
  amplitude: number;
  periodMs: number;
  clampMin?: number;
  onUpdate: (value: number) => void;
}) {
  const base = opts.base ?? 1;
  const T = Math.max(opts.periodMs, 500);
  let t = 0;
  return makeSubscribable((dt) => {
    t += dt;
    const sec = T / 1000;
    const s = base + Math.sin((t % sec) * (2 * Math.PI / sec)) * opts.amplitude;
    const v = opts.clampMin != null ? Math.max(opts.clampMin, s) : s;
    opts.onUpdate(v);
  });
}

export function createImageCinemotion(opts: {
  vfxRef: Ref<VFXState>;
  scaleAmp?: number;
  periodMs?: number;
  rotateDeg?: number;
}) {
  const amp = opts.scaleAmp ?? 0.04;
  const T = Math.max(opts.periodMs ?? 3200, 600);
  let t = 0;

  const api = makeSubscribable((dt) => {
    t += dt;
    const sec = T / 1000;
    const phase = (t % sec) * (2 * Math.PI / sec);
    const scale = 1 + (0.5 + 0.5 * Math.sin(phase)) * amp;
    const vfx = opts.vfxRef.value;
    vfx.breathScale = scale;
    vfx.vibrationOffsetX = 0;
    vfx.vibrationOffsetY = 0;
  });

  const reset = () => {
    const vfx = opts.vfxRef.value;
    vfx.breathScale = 1;
    vfx.vibrationOffsetX = 0;
    vfx.vibrationOffsetY = 0;
  };

  return { ...api, reset };
}

export type StartTextCfg = {
  split?: 'chars' | 'words';
  staggerMs?: number;
  durationMs?: number;
  easing?: string;
  from?: { opacity?: number; y?: number; scale?: number };
  to?:   { opacity?: number; y?: number; scale?: number };
};

export function runSplitTextEntrance(root: HTMLElement, cfg: StartTextCfg) {
  if (!root) return;
  const text = root.textContent ?? '';
  root.textContent = '';

  const units = (cfg.split ?? 'chars') === 'words'
    ? text.split(/(\s+)/)
    : Array.from(text);

  const spans: HTMLSpanElement[] = [];
  const frag = document.createDocumentFragment();

  for (const u of units) {
    if (u === ' ') { frag.appendChild(document.createTextNode(' ')); continue; }
    const span = document.createElement('span');
    span.className = 'split-char';
    span.style.display = 'inline-block';
    span.style.willChange = 'transform, opacity';
    span.textContent = u;
    frag.appendChild(span);
    spans.push(span);
  }
  root.appendChild(frag);

  const dur = (cfg.durationMs ?? 600);
  const stagger = (cfg.staggerMs ?? 50);
  const easing = cfg.easing ?? 'cubic-bezier(0.22, 1, 0.36, 1)';
  const from = cfg.from ?? { opacity: 0, y: 40, scale: 0.95 };
  const to   = cfg.to   ?? { opacity: 1, y: 0,  scale: 1 };

  spans.forEach((el, i) => {
    const keyframes: Keyframe[] = [
      { opacity: from.opacity ?? 0, transform: `translateY(${from.y ?? 30}px) scale(${from.scale ?? 0.95})` },
      { opacity: to.opacity ?? 1,   transform: `translateY(${to.y ?? 0}px) scale(${to.scale ?? 1})` }
    ];
    el.animate(keyframes, { duration: dur, delay: i * stagger, easing, fill: 'forwards' });
  });
}
