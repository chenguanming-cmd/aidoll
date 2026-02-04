import { createCssPlayer, ApplyCSSAnimationOptions, CSSAnimationData } from '../abstractions';

const animationData: CSSAnimationData = {
  id: "M2005",
  name: "bounceInUp",
  keyframes: {
    "from": {
      "animation-timing-function": "cubic-bezier(0.215, 0.61, 0.355, 1)",
      "opacity": 0,
      "transform": "translateX(-50%) translateY(-50%) translate3d(0, 3000px, 0)"
    },
    "60%": {
      "animation-timing-function": "cubic-bezier(0.215, 0.61, 0.355, 1)",
      "opacity": 1,
      "transform": "translateX(-50%) translateY(-50%) translate3d(0, -20px, 0)"
    },
    "75%": {
      "animation-timing-function": "cubic-bezier(0.215, 0.61, 0.355, 1)",
      "transform": "translateX(-50%) translateY(-50%) translate3d(0, 10px, 0)"
    },
    "90%": {
      "animation-timing-function": "cubic-bezier(0.215, 0.61, 0.355, 1)",
      "transform": "translateX(-50%) translateY(-50%) translate3d(0, -5px, 0)"
    },
    "to": {
      "animation-timing-function": "cubic-bezier(0.215, 0.61, 0.355, 1)",
      "transform": "translateX(-50%) translateY(-50%) translate3d(0, 0, 0)"
    }
  }
};

const player = createCssPlayer(animationData);

export function playM2005(element: HTMLElement, options: ApplyCSSAnimationOptions = {}) {
  const finalOptions = { duration: '1s', ...options };
  player.play(element, finalOptions);
}