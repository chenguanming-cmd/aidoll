// Import the correct, existing function from A0009.ts
import { playA0009Animation } from '@/U7_utils/Animate/A0009';

/**
 * A composable hook to manage the A0009 animation lifecycle.
 */
export function useManagedAnimation() {
  // A variable to hold the running animation instance
  let animationInstance: Animation | null = null;

  /**
   * Plays the A0009 animation on the given element.
   * @param el The HTML element to animate.
   */
  const play = (el: HTMLElement | null) => {
    // If a previous animation is running, cancel it first
    if (animationInstance) {
      animationInstance.cancel();
    }
    // Play the animation and store the new instance
    animationInstance = playA0009Animation(el);
  };

  /**
   * Cancels the currently running animation.
   */
  const cancel = () => {
    if (animationInstance) {
      animationInstance.cancel();
      animationInstance = null;
    }
  };

  return {
    play,
    cancel,
  };
}