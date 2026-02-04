<template>
  <div v-if="uiStateStore.branchChoice.visible" class="branch-options-container">
    <div
      v-if="!useCanvasCarousel"
      class="zoom-overlay"
      :class="{ active: isZoomed }"
      @click.stop="exitZoom"
    ></div>

    <P_3_C_31 :question="uiStateStore.branchChoice.question" />

    <div class="options-wrapper">
      <canvas
        v-if="useCanvasCarousel"
        ref="branchCanvasRef"
        class="branch-canvas"
        @pointerdown="handleCanvasPointerDown"
      />

      <div v-else class="diamond-host">
        <div
          v-for="(option, index) in displayOptions"
          :key="option.lineId"
          class="branch-card"
          :class="{
            'is-active': index === activeIndex,
            'is-zoomed': isZoomed && index === activeIndex,
            'is-hidden': isZoomed && index !== activeIndex,
          }"
          :style="getCardStyle(index)"
          @click.stop="handleCardClick(index)"
        >
          <div class="card-inner">
            <div class="card-image-wrap">
              <img
                v-if="getStoryImageSrc(option) && !brokenImages[option.lineId]"
                class="card-image"
                :src="getStoryImageSrc(option) || ''"
                alt=""
                draggable="false"
                @error="markImageBroken(option.lineId)"
              />
              <div v-else class="card-image-fallback"></div>

              <div class="play-badge" aria-hidden="true">
                <div class="play-triangle"></div>
              </div>
            </div>

            <div class="card-title">
              {{ option.text }}
            </div>

            <div v-if="isZoomed && index === activeIndex" class="card-detail">
              <div class="card-detail-text">
                {{ option.text }}
              </div>
              <button class="enter-btn" type="button" @click.stop="confirmEnter(option.lineId)">
                进入剧情
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
    
    <div :style="styles.costReminderStyle">{{ texts.costReminderText }}</div>
    <img :src="diamondIconPath" :style="styles.diamondIconStyle" alt="钻石图标" />
  </div>
</template>

<script lang="ts" setup>
import { computed, onBeforeUnmount, onMounted, ref, watch } from 'vue';
import { useS104_UIStateStore } from '@/U4_stores/S_104';
import P_3_C_31 from '../P_3_C_31/P_3_C_31.vue';
import { diamondIconPath } from './P_3_C_30_U6_assets';
import { useUI } from './P_3_C_30_inside_UI';
import { StoryInputDC } from '@/U9_domain/DC/StoryInputDC';
import { TelemetryReporter } from '@/U7_utils/TelemetryReporter';

const uiStateStore = useS104_UIStateStore();
const { texts, styles } = useUI();
const brokenImages = ref<Record<string, boolean>>({});
const useCanvasCarousel = ref(false);
const branchCanvasRef = ref<HTMLCanvasElement | null>(null);

let branchViewId: string | null = null;
let branchVisibleStartMs = 0;
let hasReportedFirstFrame = false;
let hasReportedCanvasFirstDraw = false;
let canvasFirstDrawStartMs = 0;
let canvasPerfAnim:
  | null
  | {
      viewId: string;
      trigger: string;
      startMs: number;
      frameCount: number;
      drawTotalMs: number;
      drawMaxMs: number;
    } = null;

function nowMs() {
  if (typeof performance !== 'undefined' && typeof performance.now === 'function') return performance.now();
  return Date.now();
}

function reportPerf(name: string, data: Record<string, any>) {
  void TelemetryReporter.report({
    type: 'PERF',
    name,
    status: 'success',
    data,
  });
}

function currentMode() {
  return useCanvasCarousel.value ? 'canvas' : 'dom';
}

function scheduleNextFrameMetric(action: string, extra?: Record<string, any>) {
  if (!uiStateStore.branchChoice.visible) return;
  if (!branchViewId) return;
  const t0 = nowMs();
  requestAnimationFrame(() => {
    const dt = nowMs() - t0;
    reportPerf('p3_branch_interaction_frame', {
      viewId: branchViewId,
      mode: currentMode(),
      action,
      dtMs: Number(dt.toFixed(2)),
      activeIndex: activeIndex.value,
      optionsCount: displayOptions.value.length,
      zoomed: isZoomed.value,
      ...(extra || {}),
    });
  });
}

type CanvasPose = {
  cx: number;
  cy: number;
  w: number;
  h: number;
  scale: number;
  rotYDeg: number;
  opacity: number;
  brightness: number;
  blur: number;
  z: number;
};

const designW = 440;
const designH = 956;
const canvasPoses = ref<CanvasPose[]>([]);
let rafId: number | null = null;
let anim: null | {
  startMs: number;
  durationMs: number;
  from: CanvasPose[];
  to: CanvasPose[];
} = null;
const imageCache = new Map<string, Promise<HTMLImageElement | null>>();

// ✨ MODIFIED: 过滤掉 JSON 中作为 Question 存在的占位选项 (jumpsTo === '/')
const validOptions = computed(() => {
  if (!uiStateStore.branchChoice.options) return [];
  return uiStateStore.branchChoice.options.filter(opt => opt.jumpsTo !== '/');
});

const displayOptions = computed(() => validOptions.value.slice(0, 4));

const activeIndex = ref(0);
const isZoomed = ref(false);

watch(
  () => [uiStateStore.branchChoice.visible, displayOptions.value.map(o => o.lineId).join('|')],
  () => {
    activeIndex.value = 0;
    isZoomed.value = false;
  }
);

const exitZoom = () => {
  if (!isZoomed.value) return;
  isZoomed.value = false;
  scheduleNextFrameMetric('exit_zoom');
};

const handleCardClick = (index: number) => {
  if (isZoomed.value) return;

  if (index !== activeIndex.value) {
    const prev = activeIndex.value;
    activeIndex.value = index;
    scheduleNextFrameMetric('rotate_to_center', { fromIndex: prev, toIndex: index });
    return;
  }

  isZoomed.value = true;
  scheduleNextFrameMetric('enter_zoom', { index });
};

const getRelativePos = (index: number) => {
  const count = Math.max(displayOptions.value.length, 1);
  return (index - activeIndex.value + count) % count;
};

const getCardStyle = (index: number) => {
  const rel = getRelativePos(index);

  const baseTop = isZoomed.value ? 520 : 535;
  const baseLeft = '50%';

  const style: Record<string, string | number> = {
    position: 'absolute',
    left: baseLeft,
    top: `${baseTop}px`,
    width: isZoomed.value && index === activeIndex.value ? '330px' : '280px',
    height: isZoomed.value && index === activeIndex.value ? '520px' : '420px',
    transformStyle: 'preserve-3d',
    transformOrigin: 'center center',
    transition: 'transform 500ms ease, opacity 500ms ease, filter 500ms ease, box-shadow 500ms ease, border-color 500ms ease, width 500ms ease, height 500ms ease',
    borderRadius: '18px',
    overflow: 'hidden',
    background: 'rgba(20,20,20,0.95)',
    border: index === activeIndex.value ? '2px solid rgba(236,72,153,1)' : '2px solid rgba(255,255,255,0.0)',
    boxShadow: index === activeIndex.value ? '0 0 18px rgba(236,72,153,0.55)' : '0 10px 30px rgba(0,0,0,0.35)',
    cursor: 'pointer',
    userSelect: 'none',
  };

  if (isZoomed.value) {
    if (index !== activeIndex.value) {
      style.opacity = 0;
      style.filter = 'blur(6px) brightness(0.6)';
      style.transform = 'translate(-50%, -50%) translate3d(0, 0, -120px) scale(0.65)';
      style.pointerEvents = 'none';
      style.zIndex = 1;
      return style;
    }

    style.opacity = 1;
    style.filter = 'brightness(1)';
    style.transform = 'translate(-50%, -50%) translate3d(0, -10px, 30px) scale(1.06)';
    style.zIndex = 40;
    return style;
  }

  if (rel === 0) {
    style.opacity = 1;
    style.filter = 'brightness(1)';
    style.transform = 'translate(-50%, -50%) translate3d(0, 0, 40px) scale(1)';
    style.zIndex = 30;
    return style;
  }

  if (rel === 1) {
    style.opacity = 0.92;
    style.filter = 'brightness(0.78) blur(0.5px)';
    style.transform = 'translate(-50%, -50%) translate3d(120px, 50px, 10px) rotateY(-30deg) rotateX(6deg) scale(0.84)';
    style.zIndex = 20;
    return style;
  }

  if (rel === 3) {
    style.opacity = 0.92;
    style.filter = 'brightness(0.78) blur(0.5px)';
    style.transform = 'translate(-50%, -50%) translate3d(-120px, 50px, 10px) rotateY(30deg) rotateX(6deg) scale(0.84)';
    style.zIndex = 20;
    return style;
  }

  style.opacity = 0.42;
  style.filter = 'brightness(0.58) blur(2.5px)';
  style.transform = 'translate(-50%, -50%) translate3d(0, -170px, -80px) rotateX(14deg) scale(0.72)';
  style.zIndex = 12;
  return style;
};

const resolveStoryImageSrc = (jumpsTo: string) => {
  if (!jumpsTo || jumpsTo === '/') return null;

  const raw = String(jumpsTo).trim();
  if (!raw) return null;

  if (raw.startsWith('/static/')) return raw;
  if (raw.startsWith('static/')) return `/${raw}`;

  const dotIndex = raw.lastIndexOf('.');
  const base = dotIndex >= 0 ? raw.slice(0, dotIndex) : raw;
  const ext = dotIndex >= 0 ? raw.slice(dotIndex) : '.png';

  const normalizedBase = base.replace(/([1-9])$/, '0');
  return `/static/A04_Story_images/${normalizedBase}${ext}`;
};

const getStoryImageSrc = (option: { jumpsTo: string }) => {
  return resolveStoryImageSrc(option.jumpsTo);
};

const markImageBroken = (key: string) => {
  brokenImages.value = { ...brokenImages.value, [key]: true };
};

const confirmEnter = (choiceCode: string) => {
  const options = validOptions.value;
  const idx = options.findIndex(o => o.lineId === choiceCode);
  const requiredAttr = options[idx]?.requiredAttr || 0;
  if (uiStateStore.branchChoice.visible && branchViewId) {
    reportPerf('p3_branch_enter_story', {
      viewId: branchViewId,
      mode: currentMode(),
      idx: idx >= 0 ? idx : 0,
      lineId: choiceCode,
      requiredAttr,
      activeIndex: activeIndex.value,
      optionsCount: displayOptions.value.length,
      zoomed: isZoomed.value,
    });
  }
  StoryInputDC.dc_story_choose(idx >= 0 ? idx : 0, choiceCode, requiredAttr);
};

function getQueryParam(key: string): string | null {
  if (typeof window === 'undefined') return null;
  try {
    const url = new URL(window.location.href);
    const v = url.searchParams.get(key);
    if (v !== null) return v;
  } catch { }
  const hash = window.location.hash || '';
  const qIndex = hash.indexOf('?');
  if (qIndex < 0) return null;
  const params = new URLSearchParams(hash.slice(qIndex + 1));
  return params.get(key);
}

function easeInOutCubic(t: number) {
  return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
}

function lerp(a: number, b: number, t: number) {
  return a + (b - a) * t;
}

function lerpPose(a: CanvasPose, b: CanvasPose, t: number): CanvasPose {
  return {
    cx: lerp(a.cx, b.cx, t),
    cy: lerp(a.cy, b.cy, t),
    w: lerp(a.w, b.w, t),
    h: lerp(a.h, b.h, t),
    scale: lerp(a.scale, b.scale, t),
    rotYDeg: lerp(a.rotYDeg, b.rotYDeg, t),
    opacity: lerp(a.opacity, b.opacity, t),
    brightness: lerp(a.brightness, b.brightness, t),
    blur: lerp(a.blur, b.blur, t),
    z: lerp(a.z, b.z, t),
  };
}

function resizeCanvasToDesign(canvas: HTMLCanvasElement, dpr: number) {
  canvas.width = Math.round(designW * dpr);
  canvas.height = Math.round(designH * dpr);
  canvas.style.width = `${designW}px`;
  canvas.style.height = `${designH}px`;
}

function getCanvasPoint(evt: PointerEvent, canvas: HTMLCanvasElement) {
  const rect = canvas.getBoundingClientRect();
  const sx = rect.width ? designW / rect.width : 1;
  const sy = rect.height ? designH / rect.height : 1;
  return {
    x: (evt.clientX - rect.left) * sx,
    y: (evt.clientY - rect.top) * sy,
  };
}

function computePoseForIndex(index: number): CanvasPose {
  const rel = getRelativePos(index);

  const isActive = index === activeIndex.value;
  const zoomed = isZoomed.value;

  const baseCy = zoomed ? 520 : 535;
  const w = zoomed && isActive ? 330 : 280;
  const h = zoomed && isActive ? 520 : 420;
  const cx = designW / 2;

  if (zoomed) {
    if (!isActive) {
      return {
        cx,
        cy: baseCy,
        w,
        h,
        scale: 0.65,
        rotYDeg: 0,
        opacity: 0,
        brightness: 0.6,
        blur: 6,
        z: 1,
      };
    }

    return {
      cx,
      cy: baseCy - 10,
      w,
      h,
      scale: 1.06,
      rotYDeg: 0,
      opacity: 1,
      brightness: 1,
      blur: 0,
      z: 40,
    };
  }

  if (rel === 0) {
    return {
      cx,
      cy: baseCy,
      w,
      h,
      scale: 1,
      rotYDeg: 0,
      opacity: 1,
      brightness: 1,
      blur: 0,
      z: 30,
    };
  }

  if (rel === 1) {
    return {
      cx: cx + 120,
      cy: baseCy + 50,
      w,
      h,
      scale: 0.84,
      rotYDeg: -30,
      opacity: 0.92,
      brightness: 0.78,
      blur: 0.5,
      z: 20,
    };
  }

  if (rel === 3) {
    return {
      cx: cx - 120,
      cy: baseCy + 50,
      w,
      h,
      scale: 0.84,
      rotYDeg: 30,
      opacity: 0.92,
      brightness: 0.78,
      blur: 0.5,
      z: 20,
    };
  }

  return {
    cx,
    cy: baseCy - 170,
    w,
    h,
    scale: 0.72,
    rotYDeg: 0,
    opacity: 0.42,
    brightness: 0.58,
    blur: 2.5,
    z: 12,
  };
}

function computeTargetPoses(): CanvasPose[] {
  const opts = displayOptions.value;
  const poses: CanvasPose[] = [];
  for (let i = 0; i < opts.length; i += 1) poses.push(computePoseForIndex(i));
  return poses;
}

function getCanvasDpr() {
  if (typeof window === 'undefined') return 1;
  const dpr = window.devicePixelRatio || 1;
  return Math.max(1, Math.min(3, Math.floor(dpr * 100) / 100));
}

function roundedRectPath(ctx: CanvasRenderingContext2D, x: number, y: number, w: number, h: number, r: number) {
  const rr = Math.min(r, w / 2, h / 2);
  ctx.beginPath();
  ctx.moveTo(x + rr, y);
  ctx.arcTo(x + w, y, x + w, y + h, rr);
  ctx.arcTo(x + w, y + h, x, y + h, rr);
  ctx.arcTo(x, y + h, x, y, rr);
  ctx.arcTo(x, y, x + w, y, rr);
  ctx.closePath();
}

function drawImageCover(ctx: CanvasRenderingContext2D, img: HTMLImageElement, dx: number, dy: number, dw: number, dh: number) {
  const iw = img.naturalWidth || img.width;
  const ih = img.naturalHeight || img.height;
  if (!iw || !ih) return;

  const scale = Math.max(dw / iw, dh / ih);
  const sw = dw / scale;
  const sh = dh / scale;
  const sx = (iw - sw) / 2;
  const sy = (ih - sh) / 2;
  ctx.drawImage(img, sx, sy, sw, sh, dx, dy, dw, dh);
}

function loadImage(src: string): Promise<HTMLImageElement | null> {
  if (!src) return Promise.resolve(null);
  if (typeof Image === 'undefined') return Promise.resolve(null);
  const cached = imageCache.get(src);
  if (cached) return cached;
  const p = new Promise<HTMLImageElement | null>((resolve) => {
    const img = new Image();
    img.onload = () => resolve(img);
    img.onerror = () => resolve(null);
    img.src = src;
  });
  imageCache.set(src, p);
  return p;
}

async function preloadDisplayImages() {
  const opts = displayOptions.value;
  await Promise.all(
    opts.map(async (o) => {
      const src = getStoryImageSrc(o as any);
      if (!src) return;
      if (brokenImages.value[o.lineId]) return;
      const img = await loadImage(src);
      if (!img) markImageBroken(o.lineId);
    })
  );
}

function drawCanvasFrame(ctx: CanvasRenderingContext2D, poses: CanvasPose[]) {
  ctx.clearRect(0, 0, designW, designH);

  if (isZoomed.value) {
    ctx.save();
    ctx.globalAlpha = 1;
    ctx.fillStyle = 'rgba(0,0,0,0.68)';
    ctx.fillRect(0, 0, designW, designH);
    ctx.restore();
  }

  const drawOrder = poses
    .map((p, i) => ({ p, i }))
    .sort((a, b) => (a.p.z === b.p.z ? a.i - b.i : a.p.z - b.p.z));

  for (const { p, i } of drawOrder) {
    const option = displayOptions.value[i];
    if (!option) continue;
    if (p.opacity <= 0.001) continue;
    drawCard(ctx, p, option, i === activeIndex.value, isZoomed.value && i === activeIndex.value);
  }
}

function drawCard(
  ctx: CanvasRenderingContext2D,
  pose: CanvasPose,
  option: any,
  isActive: boolean,
  isZoomedActive: boolean
) {
  const rot = (pose.rotYDeg * Math.PI) / 180;
  const cos = Math.max(0.2, Math.cos(rot));
  const w = pose.w;
  const h = pose.h;
  const halfW = (w * cos) / 2;
  const halfH = h / 2;

  ctx.save();
  ctx.translate(pose.cx, pose.cy);
  ctx.scale(pose.scale, pose.scale);
  ctx.scale(cos, 1);
  ctx.globalAlpha = pose.opacity;
  ctx.filter = `blur(${pose.blur}px) brightness(${pose.brightness})`;

  const x = -w / 2;
  const y = -h / 2;

  roundedRectPath(ctx, x, y, w, h, 18);
  ctx.clip();

  ctx.fillStyle = 'rgba(20,20,20,0.95)';
  ctx.fillRect(x, y, w, h);

  const src = getStoryImageSrc(option);
  const isBroken = src ? !!brokenImages.value[option.lineId] : true;
  const hasSrc = !!src && !isBroken;
  const imgPromise = hasSrc ? imageCache.get(src as string) : undefined;

  if (hasSrc && imgPromise) {
    (imgPromise as Promise<HTMLImageElement | null>).then((img) => {
      if (!img) return;
      scheduleCanvasDraw();
    });
  }

  if (hasSrc && imgPromise) {
    // draw if already resolved
  }

  const imgMaybe = (hasSrc && (imageCache.get(src as string) as any)) as Promise<HTMLImageElement | null> | undefined;
  if (hasSrc && imgMaybe && (imgMaybe as any).__resolved_img) {
    const img = (imgMaybe as any).__resolved_img as HTMLImageElement;
    drawImageCover(ctx, img, x, y, w, h);
  }

  ctx.save();
  const g = ctx.createLinearGradient(0, y + h * 0.55, 0, y + h);
  g.addColorStop(0, 'rgba(0,0,0,0)');
  g.addColorStop(0.55, 'rgba(0,0,0,0.72)');
  g.addColorStop(1, 'rgba(0,0,0,0.88)');
  ctx.fillStyle = g;
  ctx.fillRect(x, y + h * 0.55, w, h * 0.45);
  ctx.restore();

  ctx.save();
  ctx.filter = `blur(${pose.blur}px) brightness(1)`;
  ctx.fillStyle = 'rgba(255,255,255,1)';
  ctx.font = '16px PingFangSC, sans-serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'bottom';
  ctx.fillText(String(option.text || ''), 0, y + h - 18);
  ctx.restore();

  ctx.restore();

  ctx.save();
  ctx.translate(pose.cx, pose.cy);
  ctx.scale(pose.scale, pose.scale);
  ctx.scale(cos, 1);
  ctx.globalAlpha = pose.opacity;
  ctx.filter = 'none';

  const borderX = pose.cx - halfW * pose.scale;
  const borderY = pose.cy - halfH * pose.scale;
  const borderW = halfW * 2 * pose.scale;
  const borderH = halfH * 2 * pose.scale;

  ctx.translate(-pose.cx, -pose.cy);
  ctx.translate(borderX, borderY);
  roundedRectPath(ctx, 0, 0, borderW, borderH, 18);
  ctx.strokeStyle = isActive ? 'rgba(236,72,153,1)' : 'rgba(255,255,255,0)';
  ctx.lineWidth = 2;
  ctx.stroke();

  if (isActive) {
    ctx.save();
    ctx.shadowColor = 'rgba(236,72,153,0.55)';
    ctx.shadowBlur = 18;
    roundedRectPath(ctx, 0, 0, borderW, borderH, 18);
    ctx.strokeStyle = 'rgba(236,72,153,0.55)';
    ctx.lineWidth = 2;
    ctx.stroke();
    ctx.restore();
  }

  ctx.restore();

  if (isZoomedActive) {
    ctx.save();
    ctx.globalAlpha = 1;
    ctx.translate(pose.cx, pose.cy);
    ctx.scale(pose.scale, pose.scale);

    const bx = -pose.w / 2 + 14;
    const by = pose.h / 2 - 76 - 14 - 44 - 14 - 44;
    const bw = pose.w - 28;
    const bh = 120;

    roundedRectPath(ctx, bx, by, bw, bh, 14);
    ctx.fillStyle = 'rgba(0,0,0,0.55)';
    ctx.fill();

    ctx.fillStyle = 'rgba(255,255,255,0.88)';
    ctx.font = '14px PingFangSC, sans-serif';
    ctx.textAlign = 'left';
    ctx.textBaseline = 'top';
    ctx.fillText(String(option.text || ''), bx + 12, by + 12);

    const btnW = bw;
    const btnH = 44;
    const btnX = bx;
    const btnY = by + bh + 14;

    roundedRectPath(ctx, btnX, btnY, btnW, btnH, 12);
    ctx.fillStyle = 'rgba(236, 72, 153, 0.22)';
    ctx.fill();
    ctx.strokeStyle = 'rgba(236,72,153,0.9)';
    ctx.lineWidth = 1;
    ctx.stroke();

    ctx.fillStyle = 'rgba(255,255,255,1)';
    ctx.font = '16px PingFangSC, sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText('进入剧情', btnX + btnW / 2, btnY + btnH / 2);

    ctx.restore();
  }
}

function ensureResolvedImageTagging() {
  for (const [k, p] of imageCache.entries()) {
    const anyP: any = p as any;
    if (anyP.__tagged) continue;
    anyP.__tagged = true;
    p.then((img) => {
      (anyP as any).__resolved_img = img || null;
    });
  }
}

function scheduleCanvasDraw() {
  const canvas = branchCanvasRef.value;
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  if (!ctx) return;
  const dpr = getCanvasDpr();
  resizeCanvasToDesign(canvas, dpr);
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  ensureResolvedImageTagging();
  const shouldTime = (!!canvasPerfAnim || !hasReportedCanvasFirstDraw) && uiStateStore.branchChoice.visible;
  const t0 = shouldTime ? nowMs() : 0;
  drawCanvasFrame(ctx, canvasPoses.value.length ? canvasPoses.value : computeTargetPoses());
  if (shouldTime && branchViewId) {
    const drawMs = nowMs() - t0;
    if (!hasReportedCanvasFirstDraw) {
      hasReportedCanvasFirstDraw = true;
      const sinceVisibleMs = canvasFirstDrawStartMs ? nowMs() - canvasFirstDrawStartMs : undefined;
      reportPerf('p3_branch_canvas_first_draw', {
        viewId: branchViewId,
        mode: currentMode(),
        dpr,
        drawMs: Number(drawMs.toFixed(2)),
        sinceVisibleMs: sinceVisibleMs !== undefined ? Number(sinceVisibleMs.toFixed(2)) : undefined,
        optionsCount: displayOptions.value.length,
      });
    }
    if (canvasPerfAnim) {
      canvasPerfAnim.frameCount += 1;
      canvasPerfAnim.drawTotalMs += drawMs;
      canvasPerfAnim.drawMaxMs = Math.max(canvasPerfAnim.drawMaxMs, drawMs);
    }
  }
}

function stopAnim() {
  if (rafId != null) cancelAnimationFrame(rafId);
  rafId = null;
  anim = null;
}

function startAnimTo(target: CanvasPose[], trigger: string) {
  if (!useCanvasCarousel.value) return;
  if (!uiStateStore.branchChoice.visible) return;
  const from = canvasPoses.value.length ? canvasPoses.value : target;
  anim = {
    startMs: performance.now(),
    durationMs: 500,
    from: from.map(p => ({ ...p })),
    to: target.map(p => ({ ...p })),
  };

  if (branchViewId) {
    canvasPerfAnim = {
      viewId: branchViewId,
      trigger,
      startMs: nowMs(),
      frameCount: 0,
      drawTotalMs: 0,
      drawMaxMs: 0,
    };
  }

  const tick = () => {
    if (!anim) return;
    const now = performance.now();
    const tRaw = (now - anim.startMs) / anim.durationMs;
    const t = Math.max(0, Math.min(1, tRaw));
    const e = easeInOutCubic(t);
    const poses: CanvasPose[] = [];
    for (let i = 0; i < anim.to.length; i += 1) {
      const a = anim.from[i] || anim.from[0];
      const b = anim.to[i];
      poses.push(lerpPose(a, b, e));
    }
    canvasPoses.value = poses;
    scheduleCanvasDraw();
    if (t >= 1) {
      canvasPoses.value = anim.to.map(p => ({ ...p }));
      stopAnim();
      scheduleCanvasDraw();
      if (canvasPerfAnim && branchViewId) {
        const dt = nowMs() - canvasPerfAnim.startMs;
        reportPerf('p3_branch_canvas_anim', {
          viewId: canvasPerfAnim.viewId,
          trigger: canvasPerfAnim.trigger,
          dtMs: Number(dt.toFixed(2)),
          frames: canvasPerfAnim.frameCount,
          avgDrawMs:
            canvasPerfAnim.frameCount > 0
              ? Number((canvasPerfAnim.drawTotalMs / canvasPerfAnim.frameCount).toFixed(2))
              : undefined,
          maxDrawMs: Number(canvasPerfAnim.drawMaxMs.toFixed(2)),
          optionsCount: displayOptions.value.length,
          zoomed: isZoomed.value,
          activeIndex: activeIndex.value,
        });
      }
      canvasPerfAnim = null;
      return;
    }
    rafId = requestAnimationFrame(tick);
  };

  stopAnim();
  rafId = requestAnimationFrame(tick);
}

function pointInPose(px: number, py: number, pose: CanvasPose) {
  const rot = (pose.rotYDeg * Math.PI) / 180;
  const cos = Math.max(0.2, Math.cos(rot));
  const w = pose.w * pose.scale * cos;
  const h = pose.h * pose.scale;
  return px >= pose.cx - w / 2 && px <= pose.cx + w / 2 && py >= pose.cy - h / 2 && py <= pose.cy + h / 2;
}

function hitTestPoseIndex(px: number, py: number, poses: CanvasPose[]) {
  const order = poses
    .map((p, i) => ({ p, i }))
    .sort((a, b) => (a.p.z === b.p.z ? b.i - a.i : b.p.z - a.p.z));

  for (const { p, i } of order) {
    if (p.opacity <= 0.001) continue;
    if (pointInPose(px, py, p)) return i;
  }
  return -1;
}

function isPointInZoomButton(px: number, py: number, pose: CanvasPose) {
  const scale = pose.scale;
  const localX = (px - pose.cx) / scale;
  const localY = (py - pose.cy) / scale;

  const bx = -pose.w / 2 + 14;
  const by = pose.h / 2 - 76 - 14 - 44 - 14 - 44;
  const bw = pose.w - 28;
  const bh = 120;
  const btnX = bx;
  const btnY = by + bh + 14;
  const btnW = bw;
  const btnH = 44;

  return localX >= btnX && localX <= btnX + btnW && localY >= btnY && localY <= btnY + btnH;
}

const handleCanvasPointerDown = (evt: PointerEvent) => {
  const canvas = branchCanvasRef.value;
  if (!canvas) return;
  const p = getCanvasPoint(evt, canvas);
  const poses = canvasPoses.value.length ? canvasPoses.value : computeTargetPoses();

  if (isZoomed.value) {
    const pose = poses[activeIndex.value];
    const option = displayOptions.value[activeIndex.value];
    if (!pose || !option) {
      isZoomed.value = false;
      startAnimTo(computeTargetPoses(), 'exit_zoom');
      return;
    }

    const inside = pointInPose(p.x, p.y, pose);
    if (!inside) {
      isZoomed.value = false;
      startAnimTo(computeTargetPoses(), 'exit_zoom');
      return;
    }

    if (isPointInZoomButton(p.x, p.y, pose)) {
      confirmEnter(option.lineId);
    }
    return;
  }

  const hit = hitTestPoseIndex(p.x, p.y, poses);
  if (hit < 0) return;
  if (hit !== activeIndex.value) {
    const prev = activeIndex.value;
    activeIndex.value = hit;
    scheduleNextFrameMetric('rotate_to_center', { fromIndex: prev, toIndex: hit });
    return;
  }
  isZoomed.value = true;
  scheduleNextFrameMetric('enter_zoom', { index: hit });
};

watch(
  () => [useCanvasCarousel.value, uiStateStore.branchChoice.visible, displayOptions.value.map(o => o.lineId).join('|')],
  async () => {
    if (!useCanvasCarousel.value) return;
    if (!uiStateStore.branchChoice.visible) return;
    canvasPoses.value = computeTargetPoses();
    ensureResolvedImageTagging();
    void preloadDisplayImages().then(() => scheduleCanvasDraw());
    scheduleCanvasDraw();
  }
);

watch(
  () => [activeIndex.value, isZoomed.value, displayOptions.value.length],
  () => {
    if (!useCanvasCarousel.value) return;
    if (!uiStateStore.branchChoice.visible) return;
    const trigger = isZoomed.value ? 'enter_zoom' : 'active_or_exit_zoom';
    startAnimTo(computeTargetPoses(), trigger);
  }
);

watch(
  () => uiStateStore.branchChoice.visible,
  (visible) => {
    if (!visible) return;
    branchViewId = `p3-branch-${Date.now()}`;
    branchVisibleStartMs = nowMs();
    hasReportedFirstFrame = false;
    hasReportedCanvasFirstDraw = false;
    canvasPerfAnim = null;
    if (useCanvasCarousel.value) canvasFirstDrawStartMs = nowMs();

    reportPerf('p3_branch_visible', {
      viewId: branchViewId,
      mode: currentMode(),
      optionsCount: displayOptions.value.length,
    });

    requestAnimationFrame(() => {
      if (!branchViewId || hasReportedFirstFrame) return;
      hasReportedFirstFrame = true;
      const dt = nowMs() - branchVisibleStartMs;
      reportPerf('p3_branch_first_frame', {
        viewId: branchViewId,
        mode: currentMode(),
        dtMs: Number(dt.toFixed(2)),
        optionsCount: displayOptions.value.length,
      });
    });
  }
);

onMounted(() => {
  useCanvasCarousel.value = getQueryParam('branch_canvas') === '1';
  if (!useCanvasCarousel.value) return;
  canvasPoses.value = computeTargetPoses();
  ensureResolvedImageTagging();
  void preloadDisplayImages().then(() => scheduleCanvasDraw());
  scheduleCanvasDraw();

  const onResize = () => scheduleCanvasDraw();
  window.addEventListener('resize', onResize);
  const vv = (window as any).visualViewport as VisualViewport | undefined;
  if (vv && typeof vv.addEventListener === 'function') vv.addEventListener('resize', onResize as any);

  onBeforeUnmount(() => {
    window.removeEventListener('resize', onResize);
    if (vv && typeof vv.removeEventListener === 'function') vv.removeEventListener('resize', onResize as any);
  });
});

onBeforeUnmount(() => {
  stopAnim();
});
</script>

<style scoped>
.branch-options-container {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  z-index: 10;
  pointer-events: none; /* 允许点击穿透到背景，但在子元素上恢复 */
}

.branch-options-container > * {
  pointer-events: auto;
}

.options-wrapper {
  position: absolute;
  width: 100%;
  height: 100%;
  top: 0;
  left: 0;
}

.branch-canvas {
  position: absolute;
  top: 0;
  left: 0;
  width: 440px;
  height: 956px;
  z-index: 9;
  touch-action: manipulation;
  user-select: none;
}

.zoom-overlay {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background: rgba(0, 0, 0, 0);
  z-index: 8;
  opacity: 0;
  pointer-events: none;
  transition: opacity 500ms ease, background-color 500ms ease;
}

.zoom-overlay.active {
  opacity: 1;
  background: rgba(0, 0, 0, 0.68);
  pointer-events: auto;
}

.diamond-host {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  perspective: 1200px;
  z-index: 9;
}

.branch-card {
  display: flex;
  flex-direction: column;
}

.card-inner {
  position: relative;
  width: 100%;
  height: 100%;
  display: flex;
  flex-direction: column;
  background: linear-gradient(180deg, rgba(10,10,10,0.86) 0%, rgba(26,10,22,0.92) 100%);
}

.card-image-wrap {
  position: relative;
  width: 100%;
  flex: 1;
  overflow: hidden;
}

.branch-card.is-zoomed .card-image-wrap {
  flex: 1;
}

.card-image {
  position: relative;
  width: 100%;
  height: 100%;
  object-fit: cover;
  object-position: center;
  display: block;
}

.card-image-fallback {
  width: 100%;
  height: 100%;
  background: linear-gradient(135deg, rgba(90, 24, 154, 0.55) 0%, rgba(236, 72, 153, 0.35) 55%, rgba(255, 255, 255, 0.08) 100%);
}

.card-title {
  position: absolute;
  left: 0;
  right: 0;
  bottom: 0;
  padding: 18px 16px 16px 16px;
  color: rgba(255, 255, 255, 1);
  font-size: 16px;
  line-height: 22px;
  font-family: PingFangSC-semibold;
  text-align: center;
  background: linear-gradient(180deg, rgba(0,0,0,0) 0%, rgba(0,0,0,0.72) 55%, rgba(0,0,0,0.88) 100%);
}

.card-detail {
  position: absolute;
  left: 14px;
  right: 14px;
  bottom: 76px;
  display: flex;
  flex-direction: column;
  gap: 14px;
  padding: 14px;
  border-radius: 14px;
  background: rgba(0, 0, 0, 0.55);
  backdrop-filter: blur(6px);
}

.card-detail-text {
  flex: 1;
  color: rgba(255, 255, 255, 0.88);
  font-size: 14px;
  line-height: 20px;
  overflow: hidden;
}

.enter-btn {
  height: 44px;
  border-radius: 12px;
  border: 1px solid rgba(236, 72, 153, 0.9);
  background: rgba(236, 72, 153, 0.22);
  color: rgba(255, 255, 255, 1);
  font-size: 16px;
  font-family: PingFangSC-semibold;
}

.play-badge {
  position: absolute;
  right: 16px;
  bottom: 76px;
  width: 54px;
  height: 54px;
  border-radius: 999px;
  background: rgba(236, 72, 153, 0.25);
  border: 2px solid rgba(236, 72, 153, 0.9);
  box-shadow: 0 0 16px rgba(236, 72, 153, 0.55);
  display: flex;
  align-items: center;
  justify-content: center;
}

.play-triangle {
  width: 0;
  height: 0;
  border-top: 9px solid transparent;
  border-bottom: 9px solid transparent;
  border-left: 14px solid rgba(255, 255, 255, 0.95);
  margin-left: 3px;
}
</style>
