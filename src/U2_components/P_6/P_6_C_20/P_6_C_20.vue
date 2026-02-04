<template>
  <button
    :style="containerStyle"
    type="button"
    :disabled="!!props.disabled"
    :aria-disabled="!!props.disabled"
    aria-label="Send"
    tabindex="-1"              
    @mousedown.prevent.stop="handlePointerDown"
    @touchstart.prevent.stop="handlePointerDown"
    @pointerdown.prevent.stop="handlePointerDown"
    @click.prevent.stop="handleClick"
    @keydown.enter.stop.prevent="handleClick"
    @keydown.space.stop.prevent="handleClick"
  >
    <img
      :src="iconPath"
      alt=""
      draggable="false"
      style="width:100%;height:100%;object-fit:contain;pointer-events:none;"
    />
  </button>
</template>
<script lang="ts" setup>
import { watch, onMounted } from 'vue';
import { IProps, IEmits } from './P_6_C_20_inside_Obj';
import { useComponentStyles } from './P_6_C_20_inside_UI';
import { useControl } from './P_6_C_20_control';
import { useU6Assets } from './P_6_C_20_U6_assets';
const props = defineProps<IProps>();
const emit  = defineEmits<IEmits>();
const { containerStyle } = useComponentStyles(props);
const { handleClick, handlePointerDown } = useControl(props, emit);
const { iconPath } = useU6Assets();
onMounted(() => {
  console.log('[P_6_C_20] mounted with', {
    disabled: !!props.disabled,
    currentText: props.currentText ?? '',
  });
});
watch(() => props.currentText, (nv, ov) => {
  console.log('[P_6_C_20] currentText changed:', JSON.stringify(ov), '->', JSON.stringify(nv));
});
watch(() => props.disabled, (nv) => {
  console.log('[P_6_C_20] disabled changed:', nv);
});
</script>
