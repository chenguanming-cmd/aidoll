import { playSoundEffect, unlockAudio } from '@/U7_utils/audioPlayer';
import type { InteractReact } from './InteractSerializer';

type RenderCtx = {
  clientX: number;
  clientY: number;
};

let heartStyleInstalled = false;
let heartLayer: HTMLDivElement | null = null;

function ensureHeartLayer(): HTMLDivElement | null {
  if (typeof document === 'undefined') return null;
  if (heartLayer && document.body.contains(heartLayer)) return heartLayer;
  heartLayer = document.createElement('div');
  heartLayer.id = 'aidoll-interact-heart-layer';
  heartLayer.style.cssText = `
    position: fixed;
    inset: 0;
    pointer-events: none;
    z-index: 99999;
    overflow: hidden;
  `;
  document.body.appendChild(heartLayer);
  return heartLayer;
}

function ensureHeartStyle(): void {
  if (typeof document === 'undefined') return;
  if (heartStyleInstalled) return;
  heartStyleInstalled = true;
  const style = document.createElement('style');
  style.id = 'aidoll-interact-heart-style';
  style.textContent = `
    @keyframes aidollHeartFloat {
      0%   { opacity: 0; transform: translate3d(var(--x0), var(--y0), 0) scale(0.85) rotate(var(--r)); }
      12%  { opacity: 1; }
      70%  { opacity: 1; }
      100% { opacity: 0; transform: translate3d(var(--x1), var(--y1), 0) scale(1.15) rotate(calc(var(--r) + 10deg)); }
    }
    @keyframes aidollModelPulse {
      0% { transform: scale(1) translateZ(0); filter: saturate(1); }
      35% { transform: scale(1.015) translateZ(0); filter: saturate(1.12); }
      100% { transform: scale(1) translateZ(0); filter: saturate(1); }
    }
    .aidoll-interact-pulse {
      animation: aidollModelPulse 260ms ease-out both;
    }
  `;
  document.head.appendChild(style);
}

function findActiveCharacterImage(): HTMLElement | null {
  if (typeof document === 'undefined') return null;
  const el = document.querySelector('.el-carousel__item.is-active .carousel-image');
  return el instanceof HTMLElement ? el : null;
}

function pulseCharacter(): void {
  const el = findActiveCharacterImage();
  if (!el) return;
  el.classList.remove('aidoll-interact-pulse');
  void el.offsetHeight;
  el.classList.add('aidoll-interact-pulse');
  window.setTimeout(() => el.classList.remove('aidoll-interact-pulse'), 300);
}

function voiceIdToSrc(voiceId: number): string {
  switch (voiceId % 3) {
    case 0:
      return '/static/A02_Music/A01.mp3';
    case 1:
      return '/static/A02_Music/A02.mp3';
    default:
      return '/static/A02_Music/A03.mp3';
  }
}

function spawnHearts(ctx: RenderCtx, count: number): void {
  const layer = ensureHeartLayer();
  if (!layer) return;
  ensureHeartStyle();

  const colors = ['#ff54c5', '#ffafe6', '#8a5bff', '#5ffbcc', '#33b6e9', '#f5bb30', '#e187d2'];
  const baseX = ctx.clientX;
  const baseY = ctx.clientY;

  for (let i = 0; i < count; i++) {
    const el = document.createElement('div');
    const dx0 = (Math.random() * 14 - 7).toFixed(2);
    const dy0 = (Math.random() * 10 - 6).toFixed(2);
    const dx1 = (Math.random() * 80 - 40).toFixed(2);
    const dy1 = (-90 - Math.random() * 90).toFixed(2);
    const r = (Math.random() * 20 - 10).toFixed(2) + 'deg';
    const size = 14 + Math.floor(Math.random() * 10);
    const color = colors[Math.floor(Math.random() * colors.length)];
    const dur = 900 + Math.floor(Math.random() * 500);

    el.textContent = '❤';
    el.style.cssText = `
      position: absolute;
      left: ${baseX}px;
      top: ${baseY}px;
      font-size: ${size}px;
      line-height: 1;
      color: ${color};
      text-shadow: 0 10px 30px rgba(0,0,0,0.35);
      will-change: transform, opacity;
      --x0: ${dx0}px;
      --y0: ${dy0}px;
      --x1: ${dx1}px;
      --y1: ${dy1}px;
      --r: ${r};
      transform: translate3d(var(--x0), var(--y0), 0) scale(0.85);
      opacity: 0;
      animation: aidollHeartFloat ${dur}ms ease-out both;
    `;
    layer.appendChild(el);
    window.setTimeout(() => {
      try { layer.removeChild(el); } catch { }
    }, dur + 50);
  }
}

export class InteractRenderer {
  static render_touch(result: InteractReact, ctx: RenderCtx): void {
    if (typeof window === 'undefined') return;
    if (!result.ok) return;

    pulseCharacter();
    unlockAudio();
    playSoundEffect(voiceIdToSrc(result.voice));
    spawnHearts(ctx, 10);
  }
}
