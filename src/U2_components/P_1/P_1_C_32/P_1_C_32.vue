// P_1_C_32.vue
<template>
  <el-button
    :style="buttonStyle"
    :disabled="props.disabled"
    @click="handleClick"
  >
    More &gt;&gt;&gt;
  </el-button>
</template>
<script setup lang="ts">
import { ElButton } from 'element-plus';
import { useControl } from './P_1_C_32_control';
import { P_1_C_32_Props } from './P_1_C_32_inside_Obj';
import { buttonStyle } from './P_1_C_32_inside_UI';
const props = defineProps(P_1_C_32_Props);
const emit = defineEmits(['click']);
const { handleClick } = useControl(props, emit);
</script>