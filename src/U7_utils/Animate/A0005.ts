import config from '../../U8_config/Animate/A0005.json';

// 主函数，导出给Vue组件使用
export function playParticleExplosion(x: number, y: number): void {
  for (let i = 0; i < config.particleCount; i++) {
    createParticle(x, y);
  }
}

// 内部辅助函数，用于创建单个粒子
function createParticle(startX: number, startY: number): void {
  // 1. 创建粒子DOM元素
  const particle = document.createElement('div');
  
  // 2. 设置通用样式和随机颜色
  particle.style.position = 'absolute';
  particle.style.width = `${config.particleSize}px`;
  particle.style.height = `${config.particleSize}px`;
  particle.style.borderRadius = '50%';
  particle.style.pointerEvents = 'none';
  particle.style.backgroundColor = config.colors[Math.floor(Math.random() * config.colors.length)];

  // 💡【核心修改】
  // 添加这一行，将粒子的图层堆叠顺序（z-index）设置为 10
  particle.style.zIndex = '10';

  // 3. 将粒子放置在点击位置
  particle.style.left = `${startX - config.particleSize / 2}px`;
  particle.style.top = `${startY - config.particleSize / 2}px`;

  // 4. 计算随机运动轨迹
  const angle = Math.random() * 2 * Math.PI;
  const distance = Math.random() * (config.maxDistance - config.minDistance) + config.minDistance;
  const endX = Math.cos(angle) * distance;
  const endY = Math.sin(angle) * distance;

  // 5. 使用Web Animations API创建动画
  const animation = particle.animate(
    [
      { transform: 'translate(0, 0) scale(1)', opacity: 1 },
      { transform: `translate(${endX}px, ${endY}px) scale(0)`, opacity: 0 }
    ],
    {
      duration: Math.random() * (config.maxDuration - config.minDuration) + config.minDuration,
      easing: 'ease-out',
      fill: 'forwards'
    }
  );

  // 6. 动画结束后，从DOM中移除粒子
  animation.onfinish = () => {
    particle.remove();
  };

  // 7. 将粒子添加到页面中
  document.body.appendChild(particle);
}