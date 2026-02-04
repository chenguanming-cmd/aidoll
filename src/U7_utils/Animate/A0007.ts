import config from '../../U8_config/Animate/A0007.json';

export function playTypewriterAnimation(element: HTMLElement): Animation {
  const { options } = config;

  const keyframes = [
    { clipPath: 'inset(0 100% 0 0)' }, // 完全遮住（右侧 100%）
    { clipPath: 'inset(0 0   0 0)' }, // 全显
  ];

  // 兼容写法
  (element.style as any).clipPath = 'inset(0 100% 0 0)';
  element.style.display = 'inline-block';
  element.style.whiteSpace = 'nowrap';
  element.style.overflow = 'hidden';

  // ***** 关键修改在这里 *****
  // 将从配置文件读取的 options 和 'fill: forwards' 合并
  // 这样既保留了你的配置，又确保了动画能保持在结束状态
  const animationOptions = {
    ...options,
    fill: 'forwards' as FillMode, // `as FillMode` 是为了更好的 TypeScript 类型支持
  };

  return element.animate(keyframes as any, animationOptions);
}