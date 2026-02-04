<template>
  <component :is="tag" :style="[componentStyle, textStyle]" :class="textClasses">
    {{ props.name || 'CharacterName' }}
  </component>
</template>
<script lang="ts" setup>
// ... script部分无需修改 ...
import { IProps } from './P_9_C_7_inside_Obj';
import { useControl } from './P_9_C_7_control';
import { useComponentStyles } from './P_9_C_7_inside_UI';
import { useText } from './P_9_C_7_inside_utils';
const props = defineProps<IProps>();
useControl(props);
const { componentStyle } = useComponentStyles(props);
const { tag, textStyle, textClasses } = useText(props);
</script>