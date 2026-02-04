import { animateWithEquation, AnimationController } from '../abstractions';

const EQUATION = 'sin(t)*sin(t*1.5)';

export interface M1004Options {
  duration: number;
  onUpdate: (value: number, progress: number) => void;
  onComplete?: () => void;
}

export function playM1004(options: M1004Options): AnimationController {
  return animateWithEquation({
    ...options,
    equation: EQUATION,
  });
}