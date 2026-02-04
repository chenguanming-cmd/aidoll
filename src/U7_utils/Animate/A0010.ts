import { ref, onMounted } from 'vue';
import animationConfig from '../../U8_config/Animate/A0010.json';

export function useInfiniteBounceAnimation() {
  const animationClassName = `animate-${animationConfig.animationName}`;

  const injectAnimation = () => {
    const styleId = `style-${animationClassName}`;
    if (document.getElementById(styleId)) {
      return;
    }

    const keyframes = animationConfig.keyframes
      .map(frame => `${frame.offset * 100}% { transform: ${frame.transform}; }`)
      .join(' ');

    const style = document.createElement('style');
    style.id = styleId;
    style.innerHTML = `
      @keyframes ${animationConfig.animationName} {
        ${keyframes}
      }
      .${animationClassName} {
        animation-name: ${animationConfig.animationName};
        animation-duration: ${animationConfig.duration};
        animation-timing-function: ${animationConfig.timingFunction};
        animation-iteration-count: ${animationConfig.iterationCount};
      }
    `;
    document.head.appendChild(style);
  };

  onMounted(() => {
    injectAnimation();
  });

  return {
    animationClassName,
  };
}
