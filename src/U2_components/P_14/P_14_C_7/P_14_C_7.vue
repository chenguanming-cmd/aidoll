<template>
  <component
    v-if="isVisible"
    :is="buttonTag"
    :style="[componentStyle, buttonStyle]"
    :class="buttonClasses"
    :disabled="disabled"
    @click="handleClick"
  >
    <!-- 说明：避免在 <slot> 标签上直接使用 v-if，改为外层容器用 v-show 控制显示 -->
    <div v-show="props.icon && !props.loading">
      <slot name="icon"></slot>
    </div>
    <div v-show="props.loading">
      <slot name="loading"></slot>
    </div>
    <slot>{{ props.label }}</slot>
  </component>
</template>
<script lang="ts" setup>
import { IProps, IEmits } from './P_14_C_7_inside_Obj';
import { useControl } from './P_14_C_7_control';
import { useComponentStyles } from './P_14_C_7_inside_UI';
import { useButton, useVisibility } from './P_14_C_7_inside_utils';
const props = defineProps<IProps>();
const emit = defineEmits<IEmits>();
// FID_P14_C7_003: handleClick
const { handleClick } = useControl(props, emit);
const { componentStyle } = useComponentStyles(props);
const { buttonTag, buttonStyle, buttonClasses, disabled } = useButton(props);
// FID_P14_C7_002: isVisible
const { isVisible } = useVisibility(props);
</script>
