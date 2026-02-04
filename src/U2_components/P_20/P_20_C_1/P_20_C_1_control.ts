// U2_components/P_20/P_20_C_1/P_20_C_1_control.ts
import { watch, nextTick } from 'vue';
import { useMontageStore } from './P_20_C_1_U4_store';
import { preparePlaybackEngine } from './P_20_C_1_U9_domain';
import { componentState } from './P_20_C_1_inside_State';
import type { TimelineEvent } from '../../../U9_domain/D2_common_types';
import { animationRegistry } from './P_20_C_1_inside_Obj';

let animationTimers: NodeJS.Timeout[] = [];
const innerAudioContext = uni.createInnerAudioContext();

// ---- 门控 & 状态 ----
let audioStarted = false;
let timelineReady = false;
let scheduledOnce = false;
let timelineCache: TimelineEvent[] = [];

innerAudioContext.onError((res) => {
  console.error('‼️ 音频播放错误:', res.errMsg, 'code:', res.errCode);
  componentState.isPlaying = false;
  alert(`音频播放失败: ${res.errMsg}`);
});

// 提前注册 onPlay，避免错过首个 play()
innerAudioContext.onPlay(() => {
  if (audioStarted) return;
  audioStarted = true;
  componentState.isPlaying = true;
  console.log('✅ 音频已开始播放');
  trySchedule();
});

/** 统一把本地/URL 路径转换为 H5 可访问的 /static/...  */
function formatAssetPathForWeb(path: string): string {
  if (!path) return '';
  const normalized = path.replace(/\\/g, '/'); // 先统一斜杠
  const m = normalized.match(/\/static\/.+$/i);
  if (!m) {
    console.warn(`[Path] 未找到 /static/ 片段，原值: ${path}`);
    return normalized; // 退化返回，也能让你在 Network 看到真实请求
  }
  const web = m[0];
  return web.startsWith('/') ? web : `/${web}`;
}

/** 兜底 CSS 动画（当找不到 runner 时使用，避免“完全没动”） */
function fallbackCssEnter(el: HTMLElement, sec: number) {
  el.style.animation = 'none';
  // @ts-ignore
  void el.offsetWidth;
  el.style.animation = `enter-parallax ${sec}s ease-out 1 forwards`;
}
function fallbackCssExit(el: HTMLElement, sec: number) {
  el.style.animation = 'none';
  // @ts-ignore
  void el.offsetWidth;
  el.style.animation = `exit-fadeout ${Math.min(sec, 0.5)}s ease 1 forwards`;
}

/** 实际执行一次事件（无延迟路径 & 有延迟路径共用） */
async function runEventNow(event: TimelineEvent) {
  const layer = componentState.layers[event.layer];
  if (!layer) return;

  // 1) 设置资源 + 显示
  const srcWeb = formatAssetPathForWeb(event.image.path);
  layer.src = srcWeb;
  layer.visible = true;

  await nextTick();

  // 2) 拿 DOM
  const selector = `.image-layer[data-layer="${event.layer}"] img`;
  let target = document.querySelector(selector) as HTMLImageElement | null;
  if (!target) {
    console.warn(`[DOM] 未找到 ${selector}，下一帧重试一次`);
    await new Promise(requestAnimationFrame);
    target = document.querySelector(selector) as HTMLImageElement | null;
  }
  if (!target) {
    console.error(`[DOM] 仍未找到 ${selector}，跳过动画`);
    return;
  }

  // 3) 强制可见性兜底（防止上次 Exit 残留）
  target.style.opacity = '1';
  (target.style as any).visibility = 'visible';

  // 4) 计算时长
  const durSec = Math.max(0.05, event.animation?.duration ?? 0.3);

  // 5) 真正应用动画
  const applyAnim = () => {
    const runner = animationRegistry[event.animation.id];

    // 先清一次 CSS animation，避免 forwards 残留
    target!.style.animation = 'none';
    // @ts-ignore
    void target!.offsetWidth;

    if (!runner) {
      console.warn(`[Motion] 未注册动画 id="${event.animation.id}"，使用兜底 CSS`);
      if (event.type === 'Exit') fallbackCssExit(target!, durSec);
      else fallbackCssEnter(target!, durSec);
      return;
    }

    const opts = {
      duration: `${durSec}s`, // 给 CSS 动画用
      durationSec: durSec,    // 给数学动画用
      timingFunction: event.type === 'Exit' ? 'ease' : 'ease-out',
      iterationCount: '1',
      fillMode: 'forwards',
    } as const;

    try {
      if (event.type === 'Exit') {
        runner.exit(target!, opts as any);
      } else {
        runner.enter(target!, opts as any);
      }
    } catch (err) {
      console.error(`[Motion] 执行动画 "${event.animation.id}" 出错，使用兜底 CSS`, err);
      if (event.type === 'Exit') fallbackCssExit(target!, durSec);
      else fallbackCssEnter(target!, durSec);
    }
  };

  // 6) 如果图片已缓存，则立刻播；否则等 onload
  if (target.complete && target.naturalWidth > 0) {
    console.log('🖼️ 缓存命中，直接开播:', srcWeb);
    applyAnim();
  } else {
    console.log('🖼️ 等待图片加载后开播:', srcWeb);
    target.onload = () => applyAnim();
    target.onerror = (e) => {
      console.error(`[IMG] 加载失败: ${srcWeb}`, e);
    };
    // 强制触发加载
    target.src = srcWeb;
  }
}

/** 安排单个时间线事件：若事件已开始但未结束，则“立即补偿”；否则按 delay 定时 */
function scheduleEvent(event: TimelineEvent) {
  const now = innerAudioContext.currentTime;
  const delay = (event.startTime - now) * 1000;

  // 事件已开始但未结束 => 立即补偿执行（不再丢帧）
  if (delay < 0 && now < event.endTime) {
    console.log('⏩ 事件补偿即时执行：', event.layer, event.animation.id, {
      now: now.toFixed(3),
      start: event.startTime,
      end: event.endTime,
    });
    runEventNow(event);
    return;
  }

  // 事件已经结束就跳过
  if (now >= event.endTime) {
    return;
  }

  // 正常定时路径
  const timer = setTimeout(() => runEventNow(event), Math.max(0, delay));
  animationTimers.push(timer);
}

/** audio + timeline 双门控就绪后统一调度一次 */
function trySchedule() {
  if (scheduledOnce || !audioStarted || !timelineReady) return;
  scheduledOnce = true;
  console.log('🗓️ 开始调度事件：', timelineCache.length);

  animationTimers.forEach(clearTimeout);
  animationTimers = [];

  // 对所有事件逐个安排（含“即时补偿”）
  timelineCache.forEach(scheduleEvent);
}

/** 只监听时间线就绪 */
export function setupWatchers() {
  const store = useMontageStore();

  const stopTimelineWatch = watch(
    store.timeline,
    (tl) => {
      if (Array.isArray(tl) && tl.length > 0) {
        console.log('🎬 时间线就绪，事件数：', tl.length);
        timelineCache = tl;
        timelineReady = true;
        trySchedule();
        stopTimelineWatch();
      }
    },
    { immediate: true }
  );
}

/** 用户点击开始：手势窗口内设置音源并播放 + 异步准备资源/时间线 */
export function startEngine() {
  if (componentState.isPlaying) return;

  const store = useMontageStore();
  if ((store as any).isProcessing?.value ?? store.isProcessing) return;

  componentState.isLoading = true;
  (store as any).resetAllStores?.() ?? store.resetAllStores();

  const musicId = '0001_part_1';
  const basePath = 'D:\\00.前端代码\\Aidoll20250912\\static\\PMV';
  const audioSrc = formatAssetPathForWeb(`${basePath}\\Music\\${musicId}.wav`);

  console.log('🎵 手势内设置音源并尝试播放:', audioSrc);
  try {
    innerAudioContext.src = audioSrc;
    innerAudioContext.play();
    setTimeout(() => { if (!audioStarted) try { innerAudioContext.play(); } catch {} }, 200);
    setTimeout(() => { if (!audioStarted) try { innerAudioContext.play(); } catch {} }, 800);
  } catch (e) {
    console.warn('play() 抛错（忽略，等待重试/用户再次点击）：', e);
  }

  // 后台准备资源与时间线
  preparePlaybackEngine(musicId, basePath).finally(() => {
    componentState.isLoading = false;
  });
}

/** 清理资源 */
export function cleanup() {
  animationTimers.forEach(clearTimeout);
  animationTimers = [];
  try { innerAudioContext.stop(); } catch {}

  componentState.isPlaying = false;

  audioStarted   = false;
  timelineReady  = false;
  scheduledOnce  = false;
  timelineCache  = [];

  componentState.layers.P01.visible = false;
  componentState.layers.P02.visible = false;
  componentState.layers.P03.visible = false;
}
