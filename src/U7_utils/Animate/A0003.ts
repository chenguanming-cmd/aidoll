// U7_utils/Animate/A0003_Enter.ts

import animationData from '../../U8_config/Animate/A0003.json';

// 定义动画配置的类型接口，确保类型安全
interface AnimationConfig {
  animationName: string;
  keyframes: Keyframe[]; // 我们的JSON现在是标准的Keyframe数组格式
  duration: number;
  easing: string;
  iterations: number;
}

// 导入JSON数据并断言为我们定义的类型
const animationConfig = animationData as AnimationConfig;

/**
 * @description 应用A0003入场动画：淡入并缩放
 * @param {HTMLElement} element 需要应用动画的DOM元素
 * @returns {Animation} 返回Web Animation API的Animation实例
 */
export function playA0003_EnterAnimation(element: HTMLElement): Animation {
  // 从类型化的配置中解构出关键帧和选项
  const { keyframes, ...options } = animationConfig;

  // 调用 animate，代码干净且无需再进行类型断言
  const animation = element.animate(keyframes, options);

  return animation;
}