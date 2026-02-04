// 文件路径: U7_utils/Animate/A0009.ts

import config from '../../U8_config/Animate/A0009.json';
export function playA0009Animation(element: HTMLElement | null): Animation | null {
  // Return null immediately if no element is provided to prevent errors.
  if (!element) {
    console.warn('Animation (A0009) was not played because the target element is null.');
    return null;
  }

  const { keyframes, options } = config;

  // Apply the animation using the Web Animations API and return the instance.
  return element.animate(keyframes, options);
}