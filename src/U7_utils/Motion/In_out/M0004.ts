import { createCssPlayer, ApplyCSSAnimationOptions, CSSAnimationData } from '../abstractions';

const animationData: CSSAnimationData = {
  id: "M0004",
  name: "parallax",
  keyframes: {
    "0%": { "transform": "translateY(-20px)" },
    "100%": { "transform": "translateY(20px)" }
  }
};

const player = createCssPlayer(animationData);

export function playM0004(element: HTMLElement, options: ApplyCSSAnimationOptions = {}) {
  const finalOptions = { duration: '1s', timingFunction: 'ease-in-out', direction: 'alternate', iterationCount: 'infinite', ...options };
  player.play(element, finalOptions);
}