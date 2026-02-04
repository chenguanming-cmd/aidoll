// U2_components/P_20/P_20_C_1/P_20_C_1_inside_Obj.ts
// 统一动画注册表：
// - M000x/M200x（CSS 动画）：直接调用原有 playMxxxx(element, options)
// - M1xxx（数学动画）：自动注入 onUpdate，把方程值映射到 transform/opacity

import * as Motion from '../../../U7_utils/Motion';
import type { ApplyCSSAnimationOptions } from '../../../U7_utils/Motion';

type AnyOpts = ApplyCSSAnimationOptions & {
  durationSec?: number;
  durationMs?: number;
  reverse?: boolean;
};

type PlayFn = (el: HTMLElement, opts?: AnyOpts) => void;

export interface AnimationRunner {
  enter: PlayFn; // 正放
  exit: PlayFn;  // 反放
}

function parseDurationSec(opts?: AnyOpts): number {
  if (!opts) return 0.3;
  if (typeof opts.durationSec === 'number') return opts.durationSec;
  if (typeof opts.durationMs === 'number') return Math.max(1, opts.durationMs) / 1000;
  if (typeof opts.duration === 'string') {
    const m = opts.duration.match(/([\d.]+)/);
    if (m) return Math.max(0.01, parseFloat(m[1]));
  }
  return 0.3;
}

function toMs(sec: number): number {
  return Math.max(1, Math.round(sec * 1000));
}

/** 数学动画的通用 onUpdate：把 [-1,1] 的值映射到 Y 方向位移；Exit 额外做淡出 */
function makeMathOnUpdate(el: HTMLElement, amplitudePx: number, isExit: boolean) {
  return (value: number, progress: number) => {
    const y = Math.round(value * amplitudePx);
    // 仅示例：你也可以叠加 scale/rotate 等
    el.style.transform = `translate3d(0, ${y}px, 0)`;
    if (isExit) {
      el.style.opacity = String(1 - progress);
    } else {
      el.style.opacity = '1';
    }
  };
}

export const animationRegistry: Record<string, AnimationRunner> = {};

(function initRegistry() {
  const mod: Record<string, any> = Motion as any;

  Object.keys(mod).forEach((key) => {
    const m = key.match(/^play(M\d{4,})$/);
    if (!m) return;

    const id = m[1];
    const fn = mod[key];

    // ---------- 动态动画：M1xxx ----------
    if (/^M1\d{3,}$/.test(id) && typeof fn === 'function') {
      const enter: PlayFn = (el, opts) => {
        const sec = parseDurationSec(opts);
        try {
          fn({
            duration: toMs(sec),
            onUpdate: makeMathOnUpdate(el, 18, false), // 振幅 18px，可按需调整
          });
        } catch (err) {
          console.error(`[Motion] dynamic ${id} enter failed`, err);
        }
      };

      const exit: PlayFn = (el, opts) => {
        const sec = parseDurationSec(opts);
        try {
          fn({
            duration: toMs(sec),
            onUpdate: makeMathOnUpdate(el, 14, true), // 退出稍小振幅 + 淡出
            onComplete: () => {
              el.style.opacity = '0';
            },
          });
        } catch (err) {
          console.error(`[Motion] dynamic ${id} exit failed`, err);
        }
      };

      animationRegistry[id] = { enter, exit };
      return;
    }

    // ---------- CSS 动画：M000x/M200x ----------
    if (typeof fn === 'function') {
      const enter: PlayFn = (el, opts) => {
        fn(el, {
          ...(opts || {}),
          // 统一兜底，外部可覆盖
          iterationCount: (opts && opts.iterationCount) || '1',
          fillMode: (opts && opts.fillMode) || 'forwards',
        });
      };

      const exit: PlayFn = (el, opts) => {
        fn(el, {
          ...(opts || {}),
          direction: 'reverse',
          iterationCount: '1',
          fillMode: 'forwards',
        });
      };

      animationRegistry[id] = { enter, exit };
    }
  });

  console.log('[Motion] animationRegistry ready with ids:', Object.keys(animationRegistry));
})();
