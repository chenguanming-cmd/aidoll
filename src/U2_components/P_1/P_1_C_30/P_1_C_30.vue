// P_1_C_30.vue
<template>
  <el-text :style="textStyle" :truncated="true">
    {{ props.name }}
  </el-text>
</template>
<script setup lang="ts">
import { ElText } from 'element-plus';
import { useControl } from './P_1_C_30_control';
import { P_1_C_30_Props } from './P_1_C_30_inside_Obj';
import { textStyle } from './P_1_C_30_inside_UI';
const props = defineProps(P_1_C_30_Props);
useControl(props);
</script>