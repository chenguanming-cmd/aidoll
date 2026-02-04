// U7_utils/P_21/HeartBurst.ts
import { gsap } from 'gsap';

type Trigger = 'pointerdown' | 'click';

export interface HeartBurstOptions {
  containerSelector: string;
  poolSize?: number;
  numHearts?: number;
  zIndex?: number;
  triggerEvent?: Trigger;

  radiusBase?: number;     // 设计分辨率坐标系下的爆炸半径基准（会自动按 scale 折算）
  radiusJitter?: number;   // 半径抖动比例 0~1
  angleJitterDeg?: number; // 角度抖动（度）
  durationSec?: number;    // 动画秒数
}

export function initHeartBurst(opts: HeartBurstOptions) {
  const {
    containerSelector,
    poolSize = 480,
    numHearts = 14,
    zIndex = 460,
    triggerEvent = 'pointerdown',

    radiusBase = 280,
    radiusJitter = 0.55,
    angleJitterDeg = 22.5,
    durationSec = 0.65,
  } = opts;

  const container = document.querySelector(containerSelector) as HTMLElement | null;
  if (!container) {
    console.warn('[HeartBurst] container not found:', containerSelector);
    return { destroy() {} };
  }

  // --- SVG 层 ---
  const xmlns = 'http://www.w3.org/2000/svg';
  const xlinkns = 'http://www.w3.org/1999/xlink';
  const svg = document.createElementNS(xmlns, 'svg');
  const g = document.createElementNS(xmlns, 'g');
  const defs = document.createElementNS(xmlns, 'defs');

  svg.setAttribute('width', '100%');
  svg.setAttribute('height', '100%');
  svg.style.position = 'absolute';
  svg.style.inset = '0';
  svg.style.pointerEvents = 'none';
  svg.style.zIndex = String(zIndex);
  svg.style.overflow = 'visible';

  // 定义图元
  const heart = document.createElementNS(xmlns, 'path');
  heart.setAttribute('id', 'hb-heart');
  heart.setAttribute(
    'd',
    'M7.3,0C6.3,0,5.5,0.5,5,1.2C4.5,0.5,3.7,0,2.8,0C1.2,0,0,1.2,0,2.8C0,6.5,3.9,10,5,10 s5-3.5,5-7.3C10,1.2,8.8,0,7.3,0z'
  );

  const dot = document.createElementNS(xmlns, 'circle');
  dot.setAttribute('id', 'hb-dot');
  dot.setAttribute('cx', '4');
  dot.setAttribute('cy', '4');
  dot.setAttribute('r', '2');
  dot.setAttribute('fill', 'none');
  dot.setAttribute('stroke-width', '1');

  const ring = document.createElementNS(xmlns, 'circle');
  ring.setAttribute('id', 'hb-ring');
  ring.setAttribute('cx', '4');
  ring.setAttribute('cy', '4');
  ring.setAttribute('r', '100');
  ring.setAttribute('fill', 'none');

  defs.appendChild(heart);
  defs.appendChild(dot);
  defs.appendChild(ring);
  svg.appendChild(defs);
  svg.appendChild(g);
  container.appendChild(svg);

  // 粒子池
  const pool: SVGUseElement[] = [];
  const strokeColors = ['#E187D2', '#E0A3FF', '#F5BB30', '#9ECA98', '#35A0F0', '#BADAB0', '#33B6E9'];

  const makeUse = (href: '#hb-heart' | '#hb-dot') => {
    const u = document.createElementNS(xmlns, 'use');
    u.setAttributeNS(xlinkns, 'xlink:href', href);
    u.setAttribute('class', 'hb-p');
    g.appendChild(u);
    return u as SVGUseElement;
  };

  for (let i = 0; i < poolSize; i++) {
    const u = makeUse(i % 2 ? '#hb-heart' : '#hb-dot');
    u.setAttribute('fill', '#ef2341');
    u.setAttribute('stroke', strokeColors[i % strokeColors.length]);
    reset(u);
    pool.push(u);
  }

  let poolIndex = 0;

  function reset(u: SVGUseElement) {
    gsap.set(u, { x: -100, y: -100, scale: 0.3, alpha: 0, transformOrigin: '50% 50%' });
  }

  // 计算当前 scale（父容器使用了 CSS transform: scale(...)）
  function getScale() {
    // 约定：布局宽度固定 440px（未缩放尺寸），也可以用 container.offsetWidth 读取未缩放宽度
    const baseW = container.offsetWidth || 440;
    const rect = container.getBoundingClientRect(); // 缩放后的可见宽
    const sx = rect.width / (baseW || 1);
    const sy = rect.height / (container.offsetHeight || 956 || 1);
    return { sx, sy, rect };
  }

  function localXY(e: PointerEvent | MouseEvent) {
    const { sx, sy, rect } = getScale();
    // 点击点相对容器左上的可见像素
    const dx = (e as PointerEvent).clientX - rect.left;
    const dy = (e as PointerEvent).clientY - rect.top;
    // 换算到未缩放的本地坐标（给 GSAP/SVG 用）
    return { x: dx / sx, y: dy / sy, sx, sy };
  }

  function ringAt(x: number, y: number, done: () => void) {
    const h = document.createElementNS(xmlns, 'use');
    h.setAttributeNS(xlinkns, 'xlink:href', '#hb-heart');
    h.setAttribute('fill', '#fff');

    const d = document.createElementNS(xmlns, 'use');
    d.setAttributeNS(xlinkns, 'xlink:href', '#hb-ring');
    d.setAttribute('stroke', strokeColors[Math.floor(Math.random() * strokeColors.length)]);
    d.setAttribute('stroke-width', '2');

    g.appendChild(h);
    g.appendChild(d);

    gsap.set([h, d], { x, y, scale: 1, transformOrigin: '50% 50%', alpha: 1, fill: '#ef2341' });

    // 心形：轻微放大 + 淡出
    gsap.to(h, {
      duration: 0.6,
      alpha: 0,
      scale: 2.2,
      ease: 'back.out(1.7)',
      onComplete: () => h.remove(),
    });

    // 圆环：收缩 + 淡出，然后触发爆炸
    gsap.to(d, {
      duration: 0.35,
      alpha: 0,
      scale: 0,
      stroke: '#ef2341',
      strokeWidth: 1,
      ease: 'back.in(1.7)',
      onComplete: () => {
        d.remove();
        done();
      },
    });
  }

  function explode(x: number, y: number) {
    const step = 360 / numHearts;

    for (let i = 0; i < numHearts; i++) {
      const u = pool[poolIndex++ % poolSize];
      const angleDeg = step * i + (Math.random() * 2 - 1) * angleJitterDeg;
      const theta = (angleDeg * Math.PI) / 180;

      // 半径基于“未缩放坐标”，所以把视觉半径等比“除以 scale”
      const { sx } = getScale();
      const Rdesign = radiusBase * (1 + (Math.random() * 2 - 1) * radiusJitter);
      const Rlocal = Rdesign / (sx || 1);

      // 初始：更亮、更小（便于“从小到大”）
      gsap.set(u, { x, y, rotation: angleDeg - 90, alpha: 3, scale: 0.35, transformOrigin: '50% 50%' });

      // 目标：飞到外圈，放大到 ~1.1，并逐渐淡出
      gsap.to(u, {
        duration: durationSec,
        x: x + Math.cos(theta) * Rlocal,
        y: y + Math.sin(theta) * Rlocal,
        scale: 1.5,
        alpha: 0,
        ease: 'expo.out',
        onComplete: () => reset(u),
      });
    }
  }

  function burst(e: Event) {
    const { x, y } = localXY(e as PointerEvent);
    ringAt(x, y, () => explode(x, y));
  }

  container.addEventListener(triggerEvent, burst, { passive: true });

  // 尺寸自适配（SVG 为 100%，无需额外处理，这里只保留监听占位）
  const ro = new ResizeObserver(() => {});
  ro.observe(container);

  return {
    destroy() {
      container.removeEventListener(triggerEvent, burst);
      ro.disconnect();
      svg.remove();
    },
  };
}
