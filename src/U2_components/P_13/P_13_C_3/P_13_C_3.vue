<template>
  <span :style="componentStyle">{{ displayTitle }}</span>
</template>
<script lang="ts" setup>
import { computed } from 'vue';
import { IProps } from './P_13_C_3_inside_Obj';
import { useComponentStyles } from './P_13_C_3_inside_UI';
// FID_P13_C3_001 (title), FID_P13_C3_002 (isRead)
const props = defineProps<IProps>();
const { componentStyle } = useComponentStyles(props);
// B-273: 无数据显示 NewsTitle
const displayTitle = computed(() => props.title || 'NewsTitle');
</script>