<template>
  <Button :style="layoutStyle" @click="onClick">
    <span ref="textEl">{{ text }}</span>
    <P_3_C_32 :visible="true" />
  </Button>
</template>

<script setup lang="ts">
// 说明：defineProps/defineEmits 为编译器宏，无需从 vue 显式导入
import { ref, onMounted } from 'vue';
import { eventBus } from '../../../U7_utils/eventBus';

import { IProps, IEmits } from './P_3_C_23_inside_Obj';
import { useControl } from './P_3_C_23_control';
import { layoutStyle } from './P_3_C_23_inside_UI';
import Button from './P_3_C_23_U7_utils';
import P_3_C_32 from '../../Global/P_3_C_32/P_3_C_32.vue';
import { playTypewriterAnimation } from '../../../U7_utils/Animate/A0007';

const props = defineProps<IProps>();
const emit = defineEmits<IEmits>();

const { text, handleSelect } = useControl(props, emit);
const textEl = ref<HTMLElement | null>(null);

function onClick() {
  handleSelect();
  eventBus.emit('shake');
}

onMounted(() => {
  const el = textEl.value;
  // 确保元素存在并且浏览器支持 animate 方法
  if (el && typeof el.animate === 'function') {
    playTypewriterAnimation(el);
  }
});
</script>
