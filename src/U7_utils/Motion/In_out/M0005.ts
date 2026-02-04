import { createCssPlayer, ApplyCSSAnimationOptions, CSSAnimationData } from '../abstractions';

const animationData: CSSAnimationData = {
  id: "M0005",
  name: "dimension",
  keyframes: {
    "0%": { "transform": "rotateX(0deg)" },
    "100%": { "transform": "rotateX(-90deg)" }
  }
};

const player = createCssPlayer(animationData);

export function playM0005(element: HTMLElement, options: ApplyCSSAnimationOptions = {}) {
  const finalOptions = { duration: '1s', timingFunction: 'ease-in-out', direction: 'alternate', iterationCount: 'infinite', ...options };
  player.play(element, finalOptions);
}