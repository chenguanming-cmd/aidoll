import { animateWithEquation, AnimationController } from '../abstractions';

const EQUATION = 'cos(t)';

export interface M1002Options {
  duration: number;
  onUpdate: (value: number, progress: number) => void;
  onComplete?: () => void;
}

export function playM1002(options: M1002Options): AnimationController {
  return animateWithEquation({
    ...options,
    equation: EQUATION,
  });
}