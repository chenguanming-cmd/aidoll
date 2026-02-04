import { createComplexCssPlayer, ApplyCSSAnimationOptions, ComplexCSSAnimationData } from '../abstractions';

const animationData: ComplexCSSAnimationData = {
  id: "M0002",
  elements: [
    {
      selector: ".child1",
      animation: {
        id: "M0002_1",
        name: "growShrink",
        keyframes: {
          "0%": { "transform": "translateX(-50px) scale(0.1)" },
          "100%": { "transform": "translateX(50px) scale(1)" }
        }
      }
    },
    {
      selector: ".child2",
      animation: {
        id: "M0002_2",
        name: "slide",
        keyframes: {
          "0%": { "transform": "translateX(-50px)" },
          "100%": { "transform": "translateX(50px)" }
        }
      }
    }
  ]
};

const player = createComplexCssPlayer(animationData);

export function playM0002(container: HTMLElement, options: ApplyCSSAnimationOptions = {}) {
  player.play(container, options);
}