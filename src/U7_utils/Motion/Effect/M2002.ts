import { createCssPlayer, ApplyCSSAnimationOptions, CSSAnimationData } from '../abstractions';

const animationData: CSSAnimationData = {
  id: "M2002",
  name: "bounceIn",
  keyframes: {
    "from": {
      "animation-timing-function": "cubic-bezier(0.215, 0.61, 0.355, 1)",
      "opacity": 0,
      "transform": "translateX(-50%) translateY(-50%) scale3d(0.3, 0.3, 0.3)"
    },
    "20%": {
      "animation-timing-function": "cubic-bezier(0.215, 0.61, 0.355, 1)",
      "transform": "translateX(-50%) translateY(-50%) scale3d(1.1, 1.1, 1.1)"
    },
    "40%": {
      "animation-timing-function": "cubic-bezier(0.215, 0.61, 0.355, 1)",
      "transform": "translateX(-50%) translateY(-50%) scale3d(0.9, 0.9, 0.9)"
    },
    "60%": {
      "animation-timing-function": "cubic-bezier(0.215, 0.61, 0.355, 1)",
      "opacity": 1,
      "transform": "translateX(-50%) translateY(-50%) scale3d(1.03, 1.03, 1.03)"
    },
    "80%": {
      "animation-timing-function": "cubic-bezier(0.215, 0.61, 0.355, 1)",
      "transform": "translateX(-50%) translateY(-50%) scale3d(0.97, 0.97, 0.97)"
    },
    "to": {
      "animation-timing-function": "cubic-bezier(0.215, 0.61, 0.355, 1)",
      "opacity": 1,
      "transform": "translateX(-50%) translateY(-50%) scale3d(1, 1, 1)"
    }
  }
};

const player = createCssPlayer(animationData);

export function playM2002(element: HTMLElement, options: ApplyCSSAnimationOptions = {}) {
  const finalOptions = { duration: '1s', ...options };
  player.play(element, finalOptions);
}