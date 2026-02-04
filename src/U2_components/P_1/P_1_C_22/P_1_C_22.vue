<template>
  <el-container v-bind="utilProps">
    <P1C23 />
    <P1C24 />
  </el-container>
</template>
<script setup lang="ts">
import { ElContainer } from 'element-plus';
import { useControl } from './P_1_C_22_control';
import { useStore } from './P_1_C_22_U4_store';
import { useUtil, UtilProps } from './P_1_C_22_U7_utils';
import { useUI } from './P_1_C_22_inside_UI';
import P1C23 from '../P_1_C_23/P_1_C_23.vue';
import P1C24 from '../P_1_C_24/P_1_C_24.vue';
const props = defineProps<UtilProps>();
const emit = defineEmits([]); 
const { utilProps } = useUtil(props);
const { store } = useStore();
const { control } = useControl();
const { ui } = useUI();
</script>