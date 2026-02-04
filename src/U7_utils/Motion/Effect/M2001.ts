import { createCssPlayer, ApplyCSSAnimationOptions, CSSAnimationData } from '../abstractions';

const animationData: CSSAnimationData = {
  id: "M2001",
  name: "bounceOut",
  keyframes: {
    "20%": {
      "transform": "translateX(-50%) translateY(-50%) scale3d(0.9, 0.9, 0.9)"
    },
    "50%": {
      "opacity": 1,
      "transform": "translateX(-50%) translateY(-50%) scale3d(1.1, 1.1, 1.1)"
    },
    "55%": {
      "opacity": 1,
      "transform": "translateX(-50%) translateY(-50%) scale3d(1.1, 1.1, 1.1)"
    },
    "90%": {
      "opacity": 0,
      "transform": "translateX(-50%) translateY(-50%) scale3d(0.3, 0.3, 0.3)"
    },
    "to": {
      "opacity": 0,
      "transform": "translateX(-50%) translateY(-50%) scale3d(0.3, 0.3, 0.3)"
    }
  }
};

const player = createCssPlayer(animationData);

export function playM2001(element: HTMLElement, options: ApplyCSSAnimationOptions = {}) {
  const finalOptions = { duration: '1s', fillMode: 'forwards', ...options };
  player.play(element, finalOptions);
}