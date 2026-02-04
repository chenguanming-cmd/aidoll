import { createCssPlayer, ApplyCSSAnimationOptions, CSSAnimationData } from '../abstractions';

const animationData: CSSAnimationData = {
  id: "M2003",
  name: "float",
  keyframes: {
    "0%": {
      "transform": "translateX(-50%) translateY(-50%)"
    },
    "20%": {
      "transform": "translateX(-52%) translateY(-53%)"
    },
    "40%": {
      "transform": "translateX(-43%) translateY(-45%)"
    },
    "60%": {
      "transform": "translateX(-50%) translateY(-55%)"
    },
    "80%": {
      "transform": "translateX(-55%) translateY(-50%)"
    },
    "100%": {
      "transform": "translateX(-50%) translateY(-50%)"
    }
  }
};

const player = createCssPlayer(animationData);

export function playM2003(element: HTMLElement, options: ApplyCSSAnimationOptions = {}) {
  const finalOptions = { duration: '3s', iterationCount: 'infinite', timingFunction: 'ease-in-out', ...options };
  player.play(element, finalOptions);
}