<template>
  <div v-if="tagContent" :style="[componentStyle, tagStyle]">
    {{ tagContent }}
  </div>
</template>
<script lang="ts" setup>
import { IProps } from './P_10_C_12_inside_Obj';
import { useControl } from './P_10_C_12_control';
import { useComponentStyles } from './P_10_C_12_inside_UI';
import { useTag } from './P_10_C_12_inside_utils';
const props = withDefaults(defineProps<IProps>(), {
  rarity: 0,
});
const emit = defineEmits([]);
useControl(props, emit);
const { componentStyle } = useComponentStyles(props);
// **FIX**: Get the new tagStyle from the useTag hook
const { tagContent, tagStyle } = useTag(props);
</script>