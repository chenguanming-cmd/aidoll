import { createCssPlayer, ApplyCSSAnimationOptions, CSSAnimationData } from '../abstractions';

const animationData: CSSAnimationData = {
  id: "M0001",
  name: "easing",
  keyframes: {
    "0%": { "transform": "translateX(-120px)" },
    "75%": { "transform": "translateX(40px)" },
    "100%": { "transform": "translateX(250px)" }
  }
};

const player = createCssPlayer(animationData);

export function playM0001(element: HTMLElement, options: ApplyCSSAnimationOptions = {}) {
  const finalOptions = { duration: '2s', timingFunction: 'ease-out', ...options };
  player.play(element, finalOptions);
}