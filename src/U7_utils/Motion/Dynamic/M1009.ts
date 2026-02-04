import { animateWithEquation, AnimationController } from '../abstractions';

const EQUATION = 'sin(exp(cos(t*0.8))*2)';

export interface M1009Options {
  duration: number;
  onUpdate: (value: number, progress: number) => void;
  onComplete?: () => void;
}

export function playM1009(options: M1009Options): AnimationController {
  return animateWithEquation({
    ...options,
    equation: EQUATION,
  });
}