import { createCssPlayer, ApplyCSSAnimationOptions, CSSAnimationData } from '../abstractions';

const animationData: CSSAnimationData = {
  id: "M2004",
  name: "bounceOutDown",
  keyframes: {
    "20%": {
      "transform": "translateX(-50%) translateY(-50%) translate3d(0, 10px, 0)"
    },
    "40%": {
      "opacity": 1,
      "transform": "translateX(-50%) translateY(-50%) translate3d(0, -20px, 0)"
    },
    "45%": {
      "opacity": 1,
      "transform": "translateX(-50%) translateY(-50%) translate3d(0, -20px, 0)"
    },
    "to": {
      "opacity": 0,
      "transform": "translateX(-50%) translateY(-50%) translate3d(0, 2000px, 0)"
    }
  }
};

const player = createCssPlayer(animationData);

export function playM2004(element: HTMLElement, options: ApplyCSSAnimationOptions = {}) {
  const finalOptions = { duration: '1s', fillMode: 'forwards', ...options };
  player.play(element, finalOptions);
}