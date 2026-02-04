import { createCssPlayer, ApplyCSSAnimationOptions, CSSAnimationData } from '../abstractions';

const animationData: CSSAnimationData = {
  id: "M2007",
  name: "rumbleLevel2",
  keyframes: {
    "0%": {
      "transform": "translateX(-50%) translateY(-50%) rotate(0deg) scale(1)"
    },
    "25%": {
      "transform": "translateX(-51%) translateY(-52%) rotate(-2deg) scale(1.2)"
    },
    "50%": {
      "transform": "translateX(-50%) translateY(-50%) rotate(0deg) scale(1.1)"
    },
    "75%": {
      "transform": "translateX(-48%) translateY(-49%) rotate(2deg) scale(1.15)"
    },
    "100%": {
      "transform": "translateX(-50%) translateY(-50%) rotate(0deg) scale(1)"
    }
  }
};

const player = createCssPlayer(animationData);

export function playM2007(element: HTMLElement, options: ApplyCSSAnimationOptions = {}) {
  const finalOptions = { duration: '0.5s', iterationCount: 'infinite', ...options };
  player.play(element, finalOptions);
}