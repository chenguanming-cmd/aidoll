<template>
  <span :style="componentStyle">{{ displayTitle }}</span>
</template>
<script lang="ts" setup>
import { computed } from 'vue';
import { IProps } from './P_14_C_2_inside_Obj';
import { useComponentStyles } from './P_14_C_2_inside_UI';
const props = defineProps<IProps>();
const { componentStyle } = useComponentStyles(props);
// FID_P14_C2_001: 无数据显 "NewsTitle"
const displayTitle = computed(() => props.title || 'NewsTitle');
</script>