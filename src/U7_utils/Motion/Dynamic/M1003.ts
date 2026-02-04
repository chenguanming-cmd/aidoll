import { animateWithEquation, AnimationController } from '../abstractions';

const EQUATION = 'cos(t)*sin(t)';

export interface M1003Options {
  duration: number;
  onUpdate: (value: number, progress: number) => void;
  onComplete?: () => void;
}

export function playM1003(options: M1003Options): AnimationController {
  return animateWithEquation({
    ...options,
    equation: EQUATION,
  });
}