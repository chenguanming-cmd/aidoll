import { createCssPlayer, ApplyCSSAnimationOptions, CSSAnimationData } from '../abstractions';

const animationData: CSSAnimationData = {
  id: "M0008",
  name: "fill",
  keyframes: {
    "0%": { "width": "30px", "height": "30px" },
    "100%": { "width": "390px", "height": "844px" }
  }
};

const player = createCssPlayer(animationData);

export function playM0008(element: HTMLElement, options: ApplyCSSAnimationOptions = {}) {
  const finalOptions = { duration: '1s', timingFunction: 'ease-in-out', direction: 'alternate', iterationCount: 'infinite', ...options };
  player.play(element, finalOptions);
}