<template>
  <span :style="componentStyle">{{ displayDate }}</span>
</template>
<script lang="ts" setup>
import { computed } from 'vue';
import { IProps } from './P_14_C_3_inside_Obj';
import { useComponentStyles } from './P_14_C_3_inside_UI';
const props = defineProps<IProps>();
const { componentStyle } = useComponentStyles(props);
// FID_P14_C3_001: 无数据显 "Date"
const displayDate = computed(() => props.date || 'Date');
</script>