// P_1_C_29.vue
<template>
  <el-avatar
    :size="50"
    shape="circle"
    :src="props.src"
    @error="handleImageError"
  />
</template>
<script setup lang="ts">
import { ElAvatar } from 'element-plus';
import { useControl } from './P_1_C_29_control';
import { P_1_C_29_Props } from './P_1_C_29_inside_Obj';
const props = defineProps(P_1_C_29_Props);
const { handleImageError } = useControl(props);
</script>
