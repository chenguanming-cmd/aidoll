import { animateWithEquation, AnimationController } from '../abstractions';

const EQUATION = 'sin(tan(t)*pow(sin(t),10))';

export interface M1013Options {
  duration: number;
  onUpdate: (value: number, progress: number) => void;
  onComplete?: () => void;
}

export function playM1013(options: M1013Options): AnimationController {
  return animateWithEquation({
    ...options,
    equation: EQUATION,
  });
}