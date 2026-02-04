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
import { IProps } from './P_3_C_49_inside_Obj';
import { useControl } from './P_3_C_49_control';
import { useButtonStyles } from './P_3_C_49_inside_UI';

const props = defineProps<IProps>();
const emit = defineEmits(['optionSelected']);

const { handleClick } = useControl(props, emit);
const { buttonStyle, buttonClasses } = useButtonStyles(props);

</script>
