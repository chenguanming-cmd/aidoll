import { onMounted, ref } from 'vue';
import type { Ref } from 'vue';
import animations from '../../U8_config/Animate/A0002.json';

// 从配置文件中自动推断出所有可用的动画名称
type AnimationName = keyof typeof animations;

/**
 * 一个可复用的、用于播放持续性动画的 Composable。
 * @param targetRef - 需要应用动画的元素的引用 (ref)。
 * @param animationName - 在 animations.json 中定义的动画名称。
 */
export function useContinuousAnimation(
  targetRef: Ref<HTMLElement | null>,
  animationName: AnimationName
) {
  // 在组件挂载后执行动画
  onMounted(() => {
    if (!targetRef.value) {
      console.warn(`动画目标元素不存在，无法播放动画: ${animationName}`);
      return;
    }

    // 从 JSON 中查找动画定义
    const config = animations[animationName];
    if (!config) {
      console.warn(`动画定义不存在: ${animationName}`);
      return;
    }
    
    // 使用现代浏览器内置的 Web Animations API 来执行动画
    targetRef.value.animate(config.keyframes, config.options);
  });
}
