import { ref, computed } from 'vue';
import type { StyleValue } from 'vue';
import effects from '../../U8_config/Animate/A0001.json';

// 从配置文件中自动推断出所有可用的效果名称
type EffectName = keyof typeof effects;
/**
 * 一个可复用的、由配置驱动的交互效果 Composable。
 * @param effectName - 在 interaction_effects.json 中定义的效果名称。
 * @returns 返回包含动态样式和事件处理器的对象。
 */
export function useInteractionEffect(effectName: EffectName) {
  // 1. 根据名称从 JSON 配置中读取效果定义
  const config = effects[effectName];
  const isHovered = ref(false);
  // 如果找不到配置，返回空对象并发出警告
  if (!config) {
    console.warn(`交互效果 "${effectName}" 在配置文件中未找到。`);
    return { interactionStyle: ref({}), interactionHandlers: {} };
  }
  // 2. 根据配置和悬停状态，动态计算样式
  const interactionStyle = computed((): StyleValue => {
    const style: Record<string, any> = {
      transition: config.transition,
      cursor: 'pointer',
    };
    // 根据配置中的 type 应用不同的样式
    if (config.type === 'opacity') {
      style.opacity = isHovered.value ? config.hoverValue : config.initialValue;
    } else if (config.type === 'scale') {
      style.transform = `scale(${isHovered.value ? config.hoverValue : config.initialValue})`;
    }
    // 未来可以在此扩展更多效果类型...
    return style;
  });
  // 3. 生成事件处理器
  const interactionHandlers = {
    mouseenter: () => { isHovered.value = true; },
    mouseleave: () => { isHovered.value = false; },
  };
  return { interactionStyle, interactionHandlers };
}
