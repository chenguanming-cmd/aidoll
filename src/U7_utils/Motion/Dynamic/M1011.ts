import { animateWithEquation, AnimationController } from '../abstractions';

const EQUATION = 'pow(sin(t*PI),12)';

export interface M1011Options {
  duration: number;
  onUpdate: (value: number, progress: number) => void;
  onComplete?: () => void;
}

export function playM1011(options: M1011Options): AnimationController {
  return animateWithEquation({
    ...options,
    equation: EQUATION,
  });
}