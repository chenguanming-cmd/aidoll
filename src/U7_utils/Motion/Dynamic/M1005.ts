import { animateWithEquation, AnimationController } from '../abstractions';

const EQUATION = 'sin(tan(cos(t)*1.2))';

export interface M1005Options {
  duration: number;
  onUpdate: (value: number, progress: number) => void;
  onComplete?: () => void;
}

export function playM1005(options: M1005Options): AnimationController {
  return animateWithEquation({
    ...options,
    equation: EQUATION,
  });
}