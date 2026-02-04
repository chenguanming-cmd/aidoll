import { createCssPlayer, ApplyCSSAnimationOptions, CSSAnimationData } from '../abstractions';

const animationData: CSSAnimationData = {
  id: "M0003",
  name: "obscure",
  keyframes: {
    "0%": { "left": "-60px" },
    "100%": { "left": "30px" }
  }
};

const player = createCssPlayer(animationData);

export function playM0003(element: HTMLElement, options: ApplyCSSAnimationOptions = {}) {
  const finalOptions = { duration: '1s', timingFunction: 'cubic-bezier(0.6, 0, 0.4, 1)', direction: 'alternate', iterationCount: 'infinite', ...options };
  player.play(element, finalOptions);
}