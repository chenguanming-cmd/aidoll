import { createCssPlayer, ApplyCSSAnimationOptions, CSSAnimationData } from '../abstractions';

const animationData: CSSAnimationData = {
  id: "M0007",
  name: "zoom",
  keyframes: {
    "0%": {
        "transformOrigin": "118% 103%",
        "transform": "scale(1) translate(-50%, -50%)"
    },
    "100%": {
      "transformOrigin": "center center",
      "transform": "scale(0.412) translate(-120%, -122%)"
    }
  }
};

const player = createCssPlayer(animationData);

export function playM0007(element: HTMLElement, options: ApplyCSSAnimationOptions = {}) {
  const finalOptions = { duration: '2s', timingFunction: 'ease-in-out', direction: 'alternate', iterationCount: 'infinite', ...options };
  player.play(element, finalOptions);
}