import { createCssPlayer, ApplyCSSAnimationOptions, CSSAnimationData } from '../abstractions';

const animationData: CSSAnimationData = {
  id: "M0006",
  name: "transform",
  keyframes: {
    "0%": { "width": "60px", "borderRadius": "50%" },
    "100%": { "width": "150px", "borderRadius": "4px" }
  }
};

const player = createCssPlayer(animationData);

export function playM0006(element: HTMLElement, options: ApplyCSSAnimationOptions = {}) {
  const finalOptions = { duration: '1s', timingFunction: 'ease-in-out', direction: 'alternate', iterationCount: 'infinite', ...options };
  player.play(element, finalOptions);
}