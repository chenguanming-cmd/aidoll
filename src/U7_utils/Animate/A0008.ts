// 摇动动画封装
import config from '../../U8_config/Animate/A0008.json';

export function playShakeAnimation(element: HTMLElement): Animation {
  const { keyframes, options } = config;
  return element.animate(keyframes as Keyframe[], options);
}
