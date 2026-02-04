<template>
  <button
    :style="componentStyle"
    :class="buttonClasses"
    :disabled="props.disabled"
    @click="handleClick"
  >
    Upgrade
  </button>
</template>
<script lang="ts" setup>
import { IProps, IEmits } from './P_99_C_10_inside_Obj';
import { useControl } from './P_99_C_10_control';
import { useComponentStyles } from './P_99_C_10_inside_UI';
import { useButton } from './P_99_C_10_inside_utils';
const props = defineProps<IProps>();
const emit = defineEmits<IEmits>();
const { handleClick } = useControl(props, emit);
const { componentStyle } = useComponentStyles(props);
const { buttonClasses } = useButton(props);
</script>