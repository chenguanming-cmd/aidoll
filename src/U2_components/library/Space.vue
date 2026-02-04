<template>
  <div class="space" :style="spaceStyle">
    <slot></slot>
  </div>
</template>
<script lang="ts" setup>
import { computed, CSSProperties } from 'vue';
type Direction = 'horizontal' | 'vertical';
type Size = 'small' | 'default' | 'large' | number;
const props = defineProps<{
  direction?: Direction;
  size?: Size;
  wrap?: boolean;
}>();
const gapMap: Record<string, string> = {
  small: '8px',
  default: '12px',
  large: '16px',
};
const spaceStyle = computed((): CSSProperties => {
  const gapSize = typeof props.size === 'number' ? `${props.size}px` : (gapMap[props.size || 'default']);
  return {
    display: 'flex',
    flexDirection: props.direction === 'vertical' ? 'column' : 'row',
    gap: gapSize,
    flexWrap: props.wrap ? 'wrap' : 'nowrap',
    alignItems: 'center', // Default alignment
  };
});
</script>