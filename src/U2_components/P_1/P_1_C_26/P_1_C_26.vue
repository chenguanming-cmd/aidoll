// P_1_C_26.vue
<template>
  <div v-show="props.visible" class="drawer-mask" @click="handleClose">
    <div class="drawer-panel" @click.stop>
      <div :style="P_1_E_25_style">
        {{ P_1_E_25_text }}
      </div>
      <div :style="P_1_E_26_style"></div>
      <P_1_C_27 :style="P_1_C_27_style" />
      <div :style="P_1_E_31_style"></div>
    </div>
  </div>
</template>
<script setup lang="ts">
import P_1_C_27 from '../P_1_C_27/P_1_C_27.vue';
import { useControl } from './P_1_C_26_control';
import { P_1_C_26_Props } from './P_1_C_26_inside_Obj';
import {
  P_1_E_25_style,
  P_1_E_26_style,
  P_1_E_31_style,
  P_1_E_25_text,
  P_1_C_27_style, // 导入新增的样式
} from './P_1_C_26_inside_UI';
const props = defineProps(P_1_C_26_Props);
const emit = defineEmits(['close']);
const { handleClose } = useControl(props, emit);
</script>
<style scoped>
.drawer-mask {
  position: absolute;
  left: 0;
  top: 0;
  width: 100%;
  height: 100%;
  z-index: 60;
  background: rgba(0, 0, 0, 0.35);
}
.drawer-panel {
  position: absolute;
  right: 0;
  top: 0;
  width: 160px;
  height: 956px;
}
</style>
