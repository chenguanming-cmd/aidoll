import { animateWithEquation, AnimationController } from '../abstractions';

const EQUATION = 'cos(sin(t)*tan(t*PI)*PI/8)';

export interface M1012Options {
  duration: number;
  onUpdate: (value: number, progress: number) => void;
  onComplete?: () => void;
}

export function playM1012(options: M1012Options): AnimationController {
  return animateWithEquation({
    ...options,
    equation: EQUATION,
  });
}