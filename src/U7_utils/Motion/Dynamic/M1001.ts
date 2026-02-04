import { animateWithEquation, AnimationController } from '../abstractions';

const EQUATION = 'sin(t)';

export interface M1001Options {
  duration: number;
  onUpdate: (value: number, progress: number) => void;
  onComplete?: () => void;
}

export function playM1001(options: M1001Options): AnimationController {
  return animateWithEquation({
    ...options,
    equation: EQUATION,
  });
}