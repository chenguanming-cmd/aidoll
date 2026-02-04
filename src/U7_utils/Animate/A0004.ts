// U7_utils/Animate/A0004_Exit.ts

import animationData from '../../U8_config/Animate/A0004.json';
// 可以复用相同的类型接口定义
interface AnimationConfig {
  animationName: string;
  keyframes: Keyframe[];
  duration: number;
  easing: string;
  iterations: number;
}
// 导入JSON数据
const animationConfig = animationData as AnimationConfig;
export function playA0004_ExitAnimation(element: HTMLElement): Animation {
  // 逻辑与入场动画完全相同，只是读取的配置文件不同
  const { keyframes, ...options } = animationConfig;
  const animation = element.animate(keyframes, options);
  return animation;
}