<template>
  <component :is="tag" :style="[componentStyle, textStyle]" :class="textClasses">
    <slot>{{ props.date }}</slot>
  </component>
</template>
<script lang="ts" setup>
import { IProps } from './P_15_C_5_inside_Obj';
import { useControl } from './P_15_C_5_control';
import { useComponentStyles } from './P_15_C_5_inside_UI';
import { useText } from './P_15_C_5_inside_utils';
const props = defineProps<IProps>();
useControl(props);
const { componentStyle } = useComponentStyles(props);
const { tag, textStyle, textClasses } = useText(props);
</script>