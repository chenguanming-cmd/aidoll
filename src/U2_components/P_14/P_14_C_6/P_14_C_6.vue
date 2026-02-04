<template>
  <component 
    :is="tag" 
    :style="[componentStyle, textStyle]" 
    :class="textClasses"
    v-html="displayContent"
  >
  </component>
</template>
<script lang="ts" setup>
import { computed } from 'vue';
import { IProps } from './P_14_C_6_inside_Obj';
import { useComponentStyles } from './P_14_C_6_inside_UI';
import { useText } from './P_14_C_6_inside_utils';
const props = defineProps<IProps>();
const { componentStyle } = useComponentStyles(props);
const { tag, textStyle, textClasses } = useText(props);
// FID_P14_C6_001: 无数据显 "None"
const displayContent = computed(() => props.content || 'None');
</script>