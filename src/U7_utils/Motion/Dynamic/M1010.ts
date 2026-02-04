import { animateWithEquation, AnimationController } from '../abstractions';

const EQUATION = 'sin(t-PI*tan(t)*0.01)';

export interface M1010Options {
  duration: number;
  onUpdate: (value: number, progress: number) => void;
  onComplete?: () => void;
}

export function playM1010(options: M1010Options): AnimationController {
  return animateWithEquation({
    ...options,
    equation: EQUATION,
  });
}