import { animateWithEquation, AnimationController } from '../abstractions';

const EQUATION = 'sin(tan(t)*0.05)';

export interface M1006Options {
  duration: number;
  onUpdate: (value: number, progress: number) => void;
  onComplete?: () => void;
}

export function playM1006(options: M1006Options): AnimationController {
  return animateWithEquation({
    ...options,
    equation: EQUATION,
  });
}