<template>
  <div
    :style="buttonStyle"
    :class="buttonClasses"
    role="button"
    :aria-disabled="props.disabled"
    :tabindex="props.disabled ? -1 : 0"
    @click="handleClick"
    @keydown.enter.prevent="handleClick"
    @keydown.space.prevent="handleClick"
  >
    <span>{{ props.optionData.text }}</span>
  </div>
</template>

<script lang="ts" setup>
// 说明：defineProps/defineEmits 为编译器宏，无需从 vue 显式导入
import { IProps } from './P_3_C_41_inside_Obj';
import { useControl } from './P_3_C_41_control';
import { useButtonStyles } from './P_3_C_41_inside_UI';

const props = defineProps<IProps>();
// 修正：事件名从 'select' 改为 'optionSelected'
const emit = defineEmits(['optionSelected']);

const { handleClick } = useControl(props, emit);
const { buttonStyle, buttonClasses } = useButtonStyles(props);

</script>
