// P_1_C_31.vue
<template>
  <el-tag type="success" size="small" effect="dark" round>
    {{ formattedLevel }}
  </el-tag>
</template>
<script setup lang="ts">
import { ElTag } from 'element-plus';
import { useControl } from './P_1_C_31_control';
import { P_1_C_31_Props } from './P_1_C_31_inside_Obj';
const props = defineProps(P_1_C_31_Props);
const { formattedLevel } = useControl(props);
</script>