import { animateWithEquation, AnimationController } from '../abstractions';

const EQUATION = 'pow(abs(sin(t*2))*0.6,sin(t*2))*0.6';

export interface M1015Options {
  duration: number;
  onUpdate: (value: number, progress: number) => void;
  onComplete?: () => void;
}

export function playM1015(options: M1015Options): AnimationController {
  return animateWithEquation({
    ...options,
    equation: EQUATION,
  });
}