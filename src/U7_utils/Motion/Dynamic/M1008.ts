import { animateWithEquation, AnimationController } from '../abstractions';

const EQUATION = 'sin(pow(8,sin(t)))';

export interface M1008Options {
  duration: number;
  onUpdate: (value: number, progress: number) => void;
  onComplete?: () => void;
}

export function playM1008(options: M1008Options): AnimationController {
  return animateWithEquation({
    ...options,
    equation: EQUATION,
  });
}