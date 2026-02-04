// D:\00.前端代码\ClickReveal0915\U7_utils\P_21\Transition01.ts
// ——“爱心漩涡”径向转场（替代旧 ripple-overlay）
// 多个“实心色带”同心圆不断放大（隧道感），每圈沿圆周均匀布置爱心，整体轻微旋转。
// 纯 SVG + requestAnimationFrame，无第三方依赖。

export type HeartTunnelOptions = {
  hostSelector?: string;            // 宿主层选择器；不存在会自动创建到 .game-container
  durationMs?: number;              // 动画时长，默认 1400ms
  ringCount?: number;               // 同心圈数，默认 8
  heartsPerRing?: number;           // 每圈爱心数量，默认 12
  bandThickness?: number;           // 圆环色带厚度(px)，默认 80
  baseRadius?: number;              // 基础半径(可选)，默认自动：中心到四角最远距离
  startScale?: number;              // 初始整体缩放，默认 0.4
  endScale?: number;                // 结束整体缩放，默认 2.2
  totalRotateDeg?: number;          // 整体旋转角度(度)，默认 18
  bgColor?: string;                 // 背景色，默认 '#3434d0'
  ringColor?: string;               // 圆环色带颜色，默认 '#3a3a63'
  heartColor?: string;              // 爱心颜色，默认 '#ff7a59'
  opacity?: number;                 // 总体透明度，默认 1
  center?: { x?: number; y?: number }; // 中心坐标(像素)，默认容器中心
  debugBorder?: boolean;            // 调试边框，默认 false
};

/** 缓动：0~1 -> 0~1（easeOutCubic） */
const easeOutCubic = (k: number) => {
  k = Math.max(0, Math.min(1, k));
  return 1 - Math.pow(1 - k, 3);
};
/** 缓动：0~1 -> 0~1（easeInOutSine） */
const easeInOutSine = (k: number) => {
  k = Math.max(0, Math.min(1, k));
  return 0.5 - 0.5 * Math.cos(Math.PI * k);
};

/** 基础爱心 path（以局部(0,0)附近为“视觉中心”） */
function createHeartPath(svgNS: string, color: string): SVGPathElement {
  const p = document.createElementNS(svgNS, 'path');
  // 这个几何基本以 (0,0) 为中心附近，旋转/缩放时更稳定
  const d = `
    M -40,-20
    a 10,-10 0,0,1 40,0
    a 10,-10 0,0,1 40,0
    q 0,30 -40,60
    q -40,-30 -40,-60 z
  `;
  p.setAttribute('d', d.trim());
  p.setAttribute('fill', color);
  p.setAttribute('opacity', '0'); // 起始不可见，逐渐显现
  return p;
}

/**
 * 启动一次“爱心漩涡”转场动画。
 */
export async function startTransition01(opts: HeartTunnelOptions = {}) {
  const {
    hostSelector = '#p21-transition-layer',
    durationMs = 1400,
    ringCount = 8,
    heartsPerRing = 5,
    bandThickness = 80,
    baseRadius, // 自动计算
    startScale = 0.4,
    endScale = 2.2,
    totalRotateDeg = 18,
    bgColor = '#6E004A',
    ringColor = '#9E367D',
    heartColor = '#FFAFE6',
    opacity = 1,
    center,
    debugBorder = false,
  } = opts;

  // --- 宿主层 ---
  let host = document.querySelector(hostSelector) as HTMLElement | null;
  if (!host) {
    const root =
      (document.querySelector('.game-container') as HTMLElement) ||
      document.body;
    host = document.createElement('div');
    host.id = hostSelector.replace(/^#/, '');
    Object.assign(host.style, {
      position: 'absolute',
      inset: '0',
      zIndex: '900', // 足够高，压过视频层即可
      pointerEvents: 'none',
    } as CSSStyleDeclaration);
    root.appendChild(host);
    console.warn(
      '[Transition01] host not found, auto-created:',
      `#${host.id}`,
    );
  }
  if (debugBorder) host.style.outline = '1px dashed rgba(255,255,0,.6)';
  host.style.opacity = String(opacity);
  host.innerHTML = '';

  // --- 尺寸与中心 ---
  const rect = host.getBoundingClientRect();
  const cx = center?.x ?? rect.width / 2;
  const cy = center?.y ?? rect.height / 2;
  const autoR = Math.ceil(
    Math.sqrt(
      Math.max(cx, rect.width - cx) ** 2 +
        Math.max(cy, rect.height - cy) ** 2,
    ),
  );
  const R0 = baseRadius ?? autoR;

  // --- SVG 基础 ---
  const svgNS = 'http://www.w3.org/2000/svg';
  const svg = document.createElementNS(svgNS, 'svg');
  svg.setAttribute('width', '100%');
  svg.setAttribute('height', '100%');
  svg.setAttribute('viewBox', `0 0 ${rect.width} ${rect.height}`);
  svg.setAttribute('preserveAspectRatio', 'none');
  Object.assign(svg.style, {
    position: 'absolute',
    inset: '0',
    pointerEvents: 'none',
  } as CSSStyleDeclaration);
  host.appendChild(svg);

  // 根组：用于统一 scale + rotate
  const gRoot = document.createElementNS(svgNS, 'g');
  svg.appendChild(gRoot);

  // 背景
  const bg = document.createElementNS(svgNS, 'rect');
  bg.setAttribute('x', '0');
  bg.setAttribute('y', '0');
  bg.setAttribute('width', `${rect.width}`);
  bg.setAttribute('height', `${rect.height}`);
  bg.setAttribute('fill', bgColor);
  gRoot.appendChild(bg);

  // 一个测量圆，用来均匀取点
  const measureCircle = document.createElementNS(svgNS, 'circle');
  measureCircle.setAttribute('cx', `${cx}`);
  measureCircle.setAttribute('cy', `${cy}`);
  measureCircle.setAttribute('r', `${R0}`);
  measureCircle.setAttribute('fill', 'none');
  measureCircle.setAttribute('stroke', 'transparent');
  svg.appendChild(measureCircle);
  const circumference = measureCircle.getTotalLength();

  // --- 构建圈 ---
  type RingLayer = {
    group: SVGGElement;               // 圈组
    ring: SVGCircleElement;           // 色带
    heartGroups: SVGGElement[];       // 每个心形一个 <g>，用于定位 + 动画
  };
  const layers: RingLayer[] = [];

  const ringGap = bandThickness * 0.65; // 圈间距
  for (let i = 0; i < ringCount; i++) {
    const radius = Math.max(2, R0 - i * (bandThickness + ringGap));

    const g = document.createElementNS(svgNS, 'g');
    gRoot.appendChild(g);

    // 圆环（深色“实心色带”）
    const ring = document.createElementNS(svgNS, 'circle');
    ring.setAttribute('cx', `${cx}`);
    ring.setAttribute('cy', `${cy}`);
    ring.setAttribute('r', `${radius}`);
    ring.setAttribute('fill', 'none');
    ring.setAttribute('stroke', ringColor);
    ring.setAttribute('stroke-width', `${bandThickness}`);
    g.appendChild(ring);

    // 均匀布置爱心
    const heartGroups: SVGGElement[] = [];
    const step = circumference / heartsPerRing;
    const offset = (step * (i % 2)) / 2; // 交错
    for (let j = 0; j < heartsPerRing; j++) {
      const len = (offset + step * j) % circumference;
      const pt = measureCircle.getPointAtLength(len);
      // 从 R0 映射到当前半径
      const k = radius / R0;
      const x = cx + (pt.x - cx) * k;
      const y = cy + (pt.y - cy) * k;

      // 外层 <g>：只做定位/旋转/缩放
      const hg = document.createElementNS(svgNS, 'g');
      hg.setAttribute('transform', `translate(${x} ${y}) scale(0.001)`);
      g.appendChild(hg);

      // 内部 path：以 (0,0) 为“心形中心”附近
      const heart = createHeartPath(svgNS, heartColor);
      hg.appendChild(heart);

      heartGroups.push(hg);
    }

    layers.push({ group: g, ring, heartGroups });
  }

  // 初始整体 scale
  gRoot.setAttribute(
    'transform',
    `translate(${cx} ${cy}) scale(${startScale}) rotate(0) translate(${-cx} ${-cy})`,
  );

  // --- 动画 ---
  const t0 = performance.now();
  const total = Math.max(1, durationMs);

  return new Promise<void>((resolve) => {
    let raf = 0;
    const tick = () => {
      const now = performance.now();
      const t = now - t0;
      const k = Math.min(1, t / total);
      const done = k >= 1;

      // 根组：整体放大 + 轻微旋转
      const s = startScale + (endScale - startScale) * easeOutCubic(k);
      const rot = totalRotateDeg * easeInOutSine(k);
      gRoot.setAttribute(
        'transform',
        `translate(${cx} ${cy}) scale(${s}) rotate(${rot}) translate(${-cx} ${-cy})`,
      );

      // 爱心显隐 + 自旋（围绕各自的局部(0,0)）
      for (let i = 0; i < layers.length; i++) {
        const layer = layers[i];
        const phase = easeInOutSine(
          Math.min(1, Math.max(0, (t - (i * total) / (ringCount * 3)) / total)),
        );
        const appear = easeInOutSine(Math.min(1, (t / total) * 1.5));
        const disappear = 1 - easeInOutSine(Math.max(0, (t / total - 0.5) * 2));
        const baseK = Math.max(0, Math.min(1, Math.min(appear, disappear)));

        const spinDir = i % 2 ? -1 : 1;
        const spin = spinDir * 360 * k;

        for (const hg of layer.heartGroups) {
          const hk = (0.8 + 0.2 * phase) * baseK; // 轻微相位差
          const scale = Math.max(0.001, hk);      // 防止 0 造成不可见
          // 先 scale 再 rotate（围绕各自的局部 0,0），hg 已经 translate 到 (x,y)
          hg.setAttribute('transform', `translate${hg.getAttribute('transform')!.match(/\([\d\.\-\s]+\)/)![0]} rotate(${spin.toFixed(2)}) scale(${scale.toFixed(3)})`);
          // 让内部 path 渐显
          const path = hg.firstChild as SVGPathElement;
          path.setAttribute('opacity', (0.15 + 0.85 * hk).toFixed(2));
        }
      }

      if (done) {
        cancelAnimationFrame(raf);
        svg.style.transition = 'opacity 240ms ease';
        svg.style.opacity = '0';
        setTimeout(() => {
          host!.innerHTML = '';
          resolve();
        }, 240);
        return;
      }
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
  });
}
