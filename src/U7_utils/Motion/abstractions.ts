/**
 * @file Contains shared logic, types, and core functions for all animation modules.
 * (Final Version: No longer loads JSON files, directly processes hardcoded animation data)
 */

// --- SHARED TYPES ---
export interface ApplyCSSAnimationOptions {
  duration?: string;        // e.g. '1s' | '200ms'
  timingFunction?: string;  // e.g. 'ease-in-out'
  delay?: string;           // e.g. '0s'
  iterationCount?: string;  // e.g. '1' | 'infinite'
  direction?: string;       // e.g. 'normal' | 'reverse' | 'alternate' | 'alternate-reverse'
  fillMode?: string;        // e.g. 'none' | 'forwards' | 'backwards' | 'both'
}

export interface AnimationController {
  stop: () => void;
}

// --- CSS ANIMATION (from Hardcoded Data) ---
export interface CSSAnimationData {
  id: string;
  name: string;
  keyframes: { [step: string]: { [property: string]: string | number } };
}

// Data structure for complex animations like M0002
export interface ComplexCSSAnimationData {
  id: string;
  elements: {
    selector: string;
    animation: CSSAnimationData;
  }[];
}

const injectedStyleIds = new Set<string>();

/** Build CSS animation shorthand safely with defaults. */
function buildAnimationShorthand(name: string, options: ApplyCSSAnimationOptions = {}): string {
  const {
    duration = '1s',
    timingFunction = 'ease',
    delay = '0s',
    iterationCount = '1',
    direction = 'normal',
    fillMode = 'forwards',
  } = options;
  return [name, duration, timingFunction, delay, iterationCount, direction, fillMode].join(' ');
}

/** Try to parse a percentage string like '0%' -> number 0; otherwise return NaN. */
function parsePercentKey(step: string): number {
  const s = step.trim();
  if (!s.endsWith('%')) return NaN;
  const n = parseFloat(s.slice(0, -1));
  return isNaN(n) ? NaN : n;
}

/** Create a reversed keyframes object from the original (0%<->100%, 20%<->80%, …). */
function reverseKeyframes(
  src: CSSAnimationData['keyframes']
): CSSAnimationData['keyframes'] {
  const out: Record<string, Record<string, string | number>> = {};
  const entries = Object.entries(src);
  for (const [step, props] of entries) {
    const p = parsePercentKey(step);
    if (isNaN(p)) {
      // 非百分比键（例如 'from'/'to'）保持原样（或按需处理）
      // 这里保留原样，以免破坏自定义命名
      out[step] = { ...(props || {}) };
    } else {
      const rev = `${Math.max(0, Math.min(100, 100 - p))}%`;
      out[rev] = { ...(props || {}) };
    }
  }
  // 让 key 顺序按百分比升序，保证浏览器读取一致
  const sorted = Object.entries(out).sort((a, b) => {
    const pa = parsePercentKey(a[0]);
    const pb = parsePercentKey(b[0]);
    if (isNaN(pa) && isNaN(pb)) return 0;
    if (isNaN(pa)) return -1;
    if (isNaN(pb)) return 1;
    return pa - pb;
  });
  return Object.fromEntries(sorted);
}

/**
 * Robust keyframes injector with null/undefined guards and helpful logs.
 */
function injectCSSKeyframes(anim: CSSAnimationData): void {
  if (!anim || typeof anim !== 'object') {
    console.error('[Motion] invalid animation object:', anim);
    return;
  }
  if (!anim.id || !anim.name) {
    console.error('[Motion] animation missing id/name:', anim);
    return;
  }
  if (injectedStyleIds.has(anim.id)) return;

  const keyframeEntries = Object.entries(anim.keyframes || {});
  if (keyframeEntries.length === 0) {
    console.warn(`[Motion] animation "${anim.id}" has no keyframes, skip injecting.`);
    return;
  }

  const keyframesString = keyframeEntries
    .map(([step, properties]) => {
      if (!properties || typeof properties !== 'object') {
        console.warn(`[Motion] animation "${anim.id}" step "${step}" has no properties, skipped.`);
        return '';
      }
      const propsString = Object.entries(properties || {})
        .filter(([_, v]) => v !== undefined && v !== null)
        .map(([key, value]) => `${key.replace(/[A-Z]/g, m => '-' + m.toLowerCase())}: ${value};`)
        .join(' ');
      return propsString ? `${step} { ${propsString} }` : '';
    })
    .filter(Boolean)
    .join(' ');

  if (!keyframesString) {
    console.warn(`[Motion] animation "${anim.id}" has empty keyframes after filtering, skip injecting.`);
    return;
  }

  const style = document.createElement('style');
  style.id = `anim-style-${anim.id}`;
  style.innerHTML = `@keyframes ${anim.name} { ${keyframesString} }`;
  document.head.appendChild(style);
  injectedStyleIds.add(anim.id);
}

/** Ensure the reversed version of a CSSAnimationData is injected once; returns {id,name}. */
function ensureReversedInjected(anim: CSSAnimationData): { id: string; name: string } {
  const revId = `${anim.id}__rev`;
  const revName = `${anim.name}__rev`;
  if (!injectedStyleIds.has(revId)) {
    const reversed: CSSAnimationData = {
      id: revId,
      name: revName,
      keyframes: reverseKeyframes(anim.keyframes),
    };
    injectCSSKeyframes(reversed);
  }
  return { id: revId, name: revName };
}

/**
 * Creates a simple animation player from hardcoded data.
 * 新增：playReverse(element, options, strategy?)
 *   - strategy: 'direction'（默认，设置 animation-direction: reverse）
 *             | 'keyframes'（算法生成反转 keyframes，注入 __rev 动画名）
 */
export function createCssPlayer(animData: CSSAnimationData) {
  injectCSSKeyframes(animData);

  return {
    /** 正常播放 */
    play: (element: HTMLElement, options: ApplyCSSAnimationOptions = {}) => {
      element.style.animation = buildAnimationShorthand(animData.name, options);
    },

    /**
     * 逆序播放
     * @param element   目标元素
     * @param options   动画参数（可覆盖 duration 等）
     * @param strategy  'direction' | 'keyframes'（默认 'direction'）
     */
    playReverse: (
      element: HTMLElement,
      options: ApplyCSSAnimationOptions = {},
      strategy: 'direction' | 'keyframes' = 'direction'
    ) => {
      if (strategy === 'keyframes') {
        // 注入反转 keyframes，并用正常方向播放
        const rev = ensureReversedInjected(animData);
        // 默认值上：退出一般只播 1 次并保持终态（可被 options 覆盖）
        const merged: ApplyCSSAnimationOptions = {
          duration: options.duration ?? '0.5s',
          timingFunction: options.timingFunction ?? 'ease',
          delay: options.delay ?? '0s',
          iterationCount: options.iterationCount ?? '1',
          direction: options.direction ?? 'normal',
          fillMode: options.fillMode ?? 'forwards',
        };
        element.style.animation = buildAnimationShorthand(rev.name, merged);
      } else {
        // 不改 keyframes，直接设置 animation-direction: reverse 倒放
        const merged: ApplyCSSAnimationOptions = {
          ...options,
          direction: 'reverse',
        };
        element.style.animation = buildAnimationShorthand(animData.name, merged);
      }
    }
  };
}

/**
 * Creates a complex animation player for animations with multiple elements (like M0002).
 * Provides full defaults to avoid 'undefined' in CSS animation shorthand.
 * 同样提供 playReverse(strategy)。
 */
export function createComplexCssPlayer(animData: ComplexCSSAnimationData) {
  animData.elements.forEach(el => injectCSSKeyframes(el.animation));

  return {
    play: (container: HTMLElement, options: ApplyCSSAnimationOptions = {}) => {
      const base: Required<ApplyCSSAnimationOptions> = {
        duration: '1s',
        timingFunction: 'ease-in-out',
        delay: '0s',
        iterationCount: 'infinite',
        direction: 'alternate',
        fillMode: 'forwards',
      };
      const finalOpts = { ...base, ...options };

      animData.elements.forEach(elementConfig => {
        const target = container.querySelector(elementConfig.selector) as HTMLElement | null;
        if (!target) return;

        const anim = elementConfig.animation;
        target.style.animation = buildAnimationShorthand(anim.name, finalOpts);
      });
    },

    /**
     * 复杂动画的逆序播放
     * @param container 容器
     * @param options   同上
     * @param strategy  'direction' | 'keyframes'
     */
    playReverse: (
      container: HTMLElement,
      options: ApplyCSSAnimationOptions = {},
      strategy: 'direction' | 'keyframes' = 'direction'
    ) => {
      // 默认：退出每段动画播 1 次并保持终态
      const base: Required<ApplyCSSAnimationOptions> = {
        duration: '0.5s',
        timingFunction: 'ease',
        delay: '0s',
        iterationCount: '1',
        direction: 'normal',
        fillMode: 'forwards',
      };
      const user = { ...options };
      const placeholder: Required<ApplyCSSAnimationOptions> = {
        duration: user.duration ?? base.duration,
        timingFunction: user.timingFunction ?? base.timingFunction,
        delay: user.delay ?? base.delay,
        iterationCount: user.iterationCount ?? base.iterationCount,
        direction: user.direction ?? base.direction,
        fillMode: user.fillMode ?? base.fillMode,
      };

      animData.elements.forEach(elementConfig => {
        const target = container.querySelector(elementConfig.selector) as HTMLElement | null;
        if (!target) return;
        const anim = elementConfig.animation;

        if (strategy === 'keyframes') {
          const rev = ensureReversedInjected(anim);
          target.style.animation = buildAnimationShorthand(rev.name, placeholder);
        } else {
          // direction 方案：倒放
          target.style.animation = buildAnimationShorthand(anim.name, {
            ...placeholder,
            direction: 'reverse',
          });
        }
      });
    }
  };
}

export function clearCSSAnimation(element: HTMLElement): void {
  element.style.animation = '';
  const children = element.querySelectorAll<HTMLElement>('*');
  children.forEach(child => {
    child.style.animation = '';
  });
}

// --- Math Animation Logic (Unchanged) ---
type EquationFunction = (t: number) => number;
const functionCache = new Map<string, EquationFunction>();

function compileEquation(equation: string): EquationFunction {
  if (functionCache.has(equation)) return functionCache.get(equation)!;
  const fn = new Function('t', `const { sin, cos, tan, pow, abs, exp, PI } = Math; return ${equation}`);
  functionCache.set(equation, fn as EquationFunction);
  return fn as EquationFunction;
}

export interface AnimateMathOptions {
  equation: string;
  duration: number;
  onUpdate: (value: number, progress: number) => void;
  onComplete?: () => void;
}

export function animateWithEquation(options: AnimateMathOptions): AnimationController {
  const equationFn = compileEquation(options.equation);
  let frameId: number;
  let isStopped = false;
  const startTime = performance.now();

  const animationLoop = (currentTime: number) => {
    if (isStopped) return;
    const elapsedTime = currentTime - startTime;
    const progress = Math.min(elapsedTime / options.duration, 1);
    const t = elapsedTime / 1000;
    const value = equationFn(t);

    options.onUpdate(value, progress);
    if (progress < 1) frameId = requestAnimationFrame(animationLoop);
    else options.onComplete?.();
  };

  frameId = requestAnimationFrame(animationLoop);

  return {
    stop: () => {
      if (!isStopped) {
        cancelAnimationFrame(frameId);
        isStopped = true;
      }
    },
  };
}

/* ------------------------------
 * Backward-compatible aliases
 * ------------------------------ */
export const createCssAnimationPlayer = createCssPlayer;
export const createComplexCssAnimationPlayer = createComplexCssPlayer;
