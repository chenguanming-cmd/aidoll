import { animateWithEquation, AnimationController } from '../abstractions';

const EQUATION = 'cos(sin(t*3))*sin(t*0.2)';

export interface M1007Options {
  duration: number;
  onUpdate: (value: number, progress: number) => void;
  onComplete?: () => void;
}

export function playM1007(options: M1007Options): AnimationController {
  return animateWithEquation({
    ...options,
    equation: EQUATION,
  });
}