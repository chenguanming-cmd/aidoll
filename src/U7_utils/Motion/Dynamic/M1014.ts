import { animateWithEquation, AnimationController } from '../abstractions';

const EQUATION = 'cos(sin(t*3)+t*3)';

export interface M1014Options {
  duration: number;
  onUpdate: (value: number, progress: number) => void;
  onComplete?: () => void;
}

export function playM1014(options: M1014Options): AnimationController {
  return animateWithEquation({
    ...options,
    equation: EQUATION,
  });
}