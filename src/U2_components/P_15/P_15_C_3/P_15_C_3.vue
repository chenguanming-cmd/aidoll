<template>
  <component :is="tag" :style="[componentStyle, textStyle]" :class="textClasses">
    <slot>{{ formattedAmount }}</slot>
  </component>
</template>
<script lang="ts" setup>
import { IProps } from './P_15_C_3_inside_Obj';
import { useControl } from './P_15_C_3_control';
import { useComponentStyles } from './P_15_C_3_inside_UI';
import { useText } from './P_15_C_3_inside_utils';
const props = defineProps<IProps>();
const { formattedAmount } = useControl(props);
const { componentStyle } = useComponentStyles(props);
const { tag, textStyle, textClasses } = useText(props);
</script>