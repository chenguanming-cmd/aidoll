import animationData from '../../U8_config/Animate/A0006.json';

interface AnimationConfig {
animationName: string;
keyframes: Keyframe[];
duration: number;
easing: string;
iterations: number;
}

const animationConfig = animationData as AnimationConfig;

export function playA0006Animation(element: HTMLElement, iterations?: number): Animation {
const { keyframes, duration, easing } = animationConfig;
const actualIterations = iterations === undefined ? 1 : iterations; // 默认为1次

const animation = element.animate(
keyframes,
{
duration: duration,
easing: easing,
iterations: actualIterations,
}
);

return animation;
}