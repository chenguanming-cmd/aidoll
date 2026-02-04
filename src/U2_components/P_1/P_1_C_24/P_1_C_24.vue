<template>
  <el-text
    v-if="props.visible"
    :style="layoutStyle"
    v-bind="utilProps"
  >
    {{ textContent }}
  </el-text>
</template>
<script setup lang="ts">
import { ElText } from 'element-plus';
import { useUtil } from './P_1_C_24_U7_utils';
import type { UtilProps } from './P_1_C_24_U7_utils';
import { useUI } from './P_1_C_24_inside_UI';
interface Props extends UtilProps {
  visible: boolean;
}
const props = withDefaults(defineProps<Props>(), {
  visible: true,
});
defineEmits([]);
const { layoutStyle, textContent } = useUI();
const { utilProps } = useUtil(props);
</script>