<template>
  <div class="page-container">
    <div class="content-wrapper" :style="pageStyle">
      <canvas
        v-if="useCanvasBackground"
        ref="bgCanvasRef"
        class="background-canvas"
      />
      <P_0_C_1
        v-else
        ref="videoComponentRef"
        src="/static/videos/P_0_E_3.mp4"
        placeholderImage="/static/images/P_0/P_0_E_3.png"
        class="background-video"
      />
      <div v-if="!useCanvasBackground" class="top-gradient"></div>
      <img v-if="!useCanvasBackground" src="/static/images/P_0/P_0_E_2.png" alt="logo" class="logo" />

      <div class="main-content">
        <div class="login-title">Log in & Sign in</div>

        <P_0_C_2
          :phoneNumber="authStore.phoneNumber"
          @update:phoneNumber="authStore.updatePhoneNumber"
          :disabled="authStore.isLoggingIn || authStore.isSocialLoggingIn"
          :sendingCode="authStore.isSendingCode"
          :isError="!!authStore.phoneError"
          :errorMessage="authStore.phoneError"
          @send-code="handleSendCode"
        />

        <P_0_C_5
          :code="authStore.verificationCode"
          @update:code="authStore.updateVerificationCode"
          :codeInputDisabled="!authStore.codeSent"
          :loginDisabled="authStore.isLoginDisabled"
          :loginLoading="authStore.isLoggingIn"
          :isError="!!authStore.loginError"
          :errorMessage="authStore.loginError"
          @submit="handleLogin"
        />

        <div class="divider-container">
          <div class="divider-line"></div>
        </div>

        <div class="social-login-container">
          <P_0_C_10
            :disabled="authStore.isLoggingIn || authStore.isSocialLoggingIn"
            @click="handleGoogleLogin"
          />
          <P_0_C_11
            :disabled="authStore.isLoggingIn || authStore.isSocialLoggingIn"
            @click="handleTwitterLogin"
          />
        </div>

        <P_0_C_14 class="privacy-link" />

        <P_0_C_8 :visible="!!authStore.phoneError" :message="authStore.phoneError" @close="authStore.clearErrors" />
        <P_0_C_9 :visible="!!authStore.loginError" :message="authStore.loginError" @close="authStore.clearErrors" />
      </div>
    </div>
  </div>
</template>

<script lang="ts" setup>
import { ref, onMounted, onBeforeUnmount } from 'vue';
import { useViewportScaler } from '../U7_utils/Z_1'; 
import { useS0_1Store } from '../U4_stores/S_101/S_0_1';
import { TelemetryReporter } from '../U7_utils/TelemetryReporter';

import P_0_C_1 from '../U2_components/P_0/P_0_C_1/P_0_C_1.vue';
import P_0_C_2 from '../U2_components/P_0/P_0_C_2/P_0_C_2.vue';
import P_0_C_5 from '../U2_components/P_0/P_0_C_5/P_0_C_5.vue';
import P_0_C_10 from '../U2_components/P_0/P_0_C_10/P_0_C_10.vue';
import P_0_C_11 from '../U2_components/P_0/P_0_C_11/P_0_C_11.vue';
import P_0_C_14 from '../U2_components/P_0/P_0_C_14/P_0_C_14.vue';
import P_0_C_8 from '../U2_components/P_0/P_0_C_8/P_0_C_8.vue';
import P_0_C_9 from '../U2_components/P_0/P_0_C_9/P_0_C_9.vue';

const authStore = useS0_1Store();

const { pageStyle } = useViewportScaler(440, 956);

type VideoComponentExposed = { play: () => void; pause: () => void };
const videoComponentRef = ref<VideoComponentExposed | null>(null);

const useCanvasBackground = ref(false);
const bgCanvasRef = ref<any>(null);
let cleanupCanvasResize: null | (() => void) = null;
let p0ViewId: string | null = null;
let hasReportedCanvasFirstDraw = false;

function resolveBgCanvasEl(): HTMLCanvasElement | null {
  // 中文注解：兼容 uni-app/浏览器环境，ref 可能不是原生 canvas，需要从 $el 或子节点里取真实 canvas
  const raw: any = bgCanvasRef.value;
  if (!raw) return null;
  const el = raw && raw.$el ? raw.$el : raw;
  if (typeof HTMLCanvasElement !== 'undefined' && el instanceof HTMLCanvasElement) return el;
  if (el && typeof el.querySelector === 'function') {
    const found = el.querySelector('canvas');
    if (found && typeof HTMLCanvasElement !== 'undefined' && found instanceof HTMLCanvasElement) return found;
  }
  return null;
}

function getQueryParam(key: string): string | null {
  // 中文注解：只在浏览器端读取 URL 参数（例如：/#/U1_pages/P_0?canvas=1）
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

const imageCache = new Map<string, Promise<HTMLImageElement | null>>();

function loadImage(src: string): Promise<HTMLImageElement | null> {
  // 中文注解：加载图片资源，用于 Canvas 绘制（失败时返回 null，不影响页面正常使用）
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

function drawImageCover(
  ctx: CanvasRenderingContext2D,
  img: CanvasImageSource,
  dx: number,
  dy: number,
  dw: number,
  dh: number
) {
  // 中文注解：把图片“等比例铺满”目标区域（类似 CSS 的 background-size: cover）
  const srcW = (img as any).naturalWidth || (img as any).videoWidth || 0;
  const srcH = (img as any).naturalHeight || (img as any).videoHeight || 0;
  if (!srcW || !srcH) return;
  const scale = Math.max(dw / srcW, dh / srcH);
  const sw = dw / scale;
  const sh = dh / scale;
  const sx = (srcW - sw) / 2;
  const sy = (srcH - sh) / 2;
  ctx.drawImage(img as any, sx, sy, sw, sh, dx, dy, dw, dh);
}

async function renderCanvasBackground(viewId?: string) {
  // 中文注解：Canvas 背景只画“低频静态内容”（底色/背景图/渐变/Logo）
  const canvas = resolveBgCanvasEl();
  if (!canvas) return;
  if (typeof (canvas as any).getContext !== 'function') return;
  const ctx = canvas.getContext('2d');
  if (!ctx) return;

  const shouldReport = !hasReportedCanvasFirstDraw && !!viewId;
  const t0 = shouldReport ? performance.now() : 0;

  const dpr = Math.max(1, Math.min(3, Math.floor((window.devicePixelRatio || 1) * 100) / 100));
  const designW = 440;
  const designH = 956;

  canvas.width = Math.round(designW * dpr);
  canvas.height = Math.round(designH * dpr);
  canvas.style.width = `${designW}px`;
  canvas.style.height = `${designH}px`;

  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  ctx.clearRect(0, 0, designW, designH);

  ctx.fillStyle = '#3a1c31';
  ctx.fillRect(0, 0, designW, designH);

  const tBg0 = shouldReport ? performance.now() : 0;
  const bgImg = await loadImage('/static/images/P_0/P_0_E_3.png');
  const bgLoadMs = shouldReport ? performance.now() - tBg0 : undefined;
  if (bgImg) {
    drawImageCover(ctx, bgImg, 0, 0, 440, 353);
  }

  const g = ctx.createLinearGradient(0, 0, 0, 116);
  g.addColorStop(0, 'rgba(0,0,0,0.8)');
  g.addColorStop(1, 'rgba(0,0,0,0)');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, 440, 116);

  const tLogo0 = shouldReport ? performance.now() : 0;
  const logoImg = await loadImage('/static/images/P_0/P_0_E_2.png');
  const logoLoadMs = shouldReport ? performance.now() - tLogo0 : undefined;
  if (logoImg) {
    ctx.drawImage(logoImg, 26, 72, 56, 25);
  }

  if (shouldReport) {
    hasReportedCanvasFirstDraw = true;
    const drawMs = performance.now() - t0;
    void TelemetryReporter.report({
      type: 'PERF',
      name: 'p0_canvas_first_draw',
      status: 'success',
      data: {
        viewId,
        drawMs: Number(drawMs.toFixed(2)),
        dpr,
        canvasW: canvas.width,
        canvasH: canvas.height,
        bgOk: !!bgImg,
        logoOk: !!logoImg,
        bgLoadMs: bgLoadMs !== undefined ? Number(bgLoadMs.toFixed(2)) : undefined,
        logoLoadMs: logoLoadMs !== undefined ? Number(logoLoadMs.toFixed(2)) : undefined,
      },
    });
  }
}

onMounted(() => {
  // 中文注解：canvas=1 时启用“Canvas 背景层”，输入/按钮仍然走 DOM（更稳、更好维护）
  p0ViewId = `p0-view-${Date.now()}`;
  useCanvasBackground.value = getQueryParam('canvas') === '1';
  if (!useCanvasBackground.value) {
    videoComponentRef.value?.play();
  }
  authStore.clearErrors();

  const mountT0 = typeof performance !== 'undefined' ? performance.now() : Date.now();
  requestAnimationFrame(() => {
    const dt = (typeof performance !== 'undefined' ? performance.now() : Date.now()) - mountT0;
    void TelemetryReporter.report({
      type: 'PERF',
      name: 'p0_first_frame',
      status: 'success',
      data: { viewId: p0ViewId, dtMs: Number(dt.toFixed(2)), canvas: useCanvasBackground.value },
    });
  });

  if (useCanvasBackground.value) {
    const scheduleDraw = () => {
      requestAnimationFrame(() => void renderCanvasBackground(p0ViewId || undefined));
    };
    scheduleDraw();
    const onResize = () => scheduleDraw();
    window.addEventListener('resize', onResize);
    const vv = (window as any).visualViewport as VisualViewport | undefined;
    if (vv && typeof vv.addEventListener === 'function') vv.addEventListener('resize', onResize as any);
    cleanupCanvasResize = () => {
      window.removeEventListener('resize', onResize);
      if (vv && typeof vv.removeEventListener === 'function') vv.removeEventListener('resize', onResize as any);
    };
  }
});

onBeforeUnmount(() => {
  videoComponentRef.value?.pause();
  if (cleanupCanvasResize) cleanupCanvasResize();
  cleanupCanvasResize = null;
});

const handleSendCode = async () => {
  await authStore.sendCode();
};

const handleLogin = async () => {
  await authStore.loginByPhone();
};

const handleGoogleLogin = async () => {
  await authStore.loginByGoogle();
};

const handleTwitterLogin = async () => {
  await authStore.loginByTwitter();
};
</script>

<style scoped>
.page-container {
  width: 100vw;
  height: 100dvh;
  min-height: 100vh;
  position: fixed;
  inset: 0;
  overflow: hidden;
  display: flex;
  justify-content: center;
  align-items: center;
  background-color: #000;
}
.content-wrapper {
  position: relative;
  width: 440px;
  height: 956px;
  overflow: hidden;
  background: #3a1c31;
}

.background-canvas {
  position: absolute;
  left: 0;
  top: 0;
  width: 440px;
  height: 956px;
  z-index: 1;
}

.background-video {
  position: absolute;
  left: 0;
  top: 0;
  width: 440px;
  height: 353px;
  z-index: 1;
  object-fit: cover;
}
.top-gradient {
  position: absolute;
  left: 0;
  top: 0;
  width: 440px;
  height: 116px;
  background: linear-gradient(180deg, rgba(0, 0, 0, 0.8) 0%, rgba(0, 0, 0, 0) 100%);
  z-index: 2;
}
.logo {
  position: absolute;
  left: 26px;
  top: 72px;
  width: 56px;
  height: 25px;
  z-index: 3;
}
.main-content {
  position: absolute;
  left: 0;
  top: 375px;
  width: 100%;
  padding: 0 35px;
  box-sizing: border-box;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 20px;
  z-index: 5;
}
.login-title {
  color: #fff;
  font-size: 18px;
  font-family: Ubuntu-bold, sans-serif;
  margin-bottom: 25px;
}
.divider-container {
  width: 100%;
  display: flex;
  align-items: center;
  justify-content: center;
  margin-top: 55px;
  margin-bottom: 30px;
}
.divider-line {
  width: 100%;
  height: 1px;
  background-color: rgba(187, 187, 187, 0.5);
}
.social-login-container {
  width: 100%;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 15px;
}
.privacy-link {
  margin-top: 25px;
}
</style>
