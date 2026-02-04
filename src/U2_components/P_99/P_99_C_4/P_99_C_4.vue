<template>
  <component
    :is="tag"
    :style="componentStyle"
    :class="buttonClasses"
    :disabled="isDisabled"
    @click="handleClick"
  >
    Chat
  </component>
</template>
<script lang="ts" setup>
import { IProps, IEmits } from './P_99_C_4_inside_Obj';
import { useControl } from './P_99_C_4_control';
import { useComponentStyles } from './P_99_C_4_inside_UI';
import { useButton } from './P_99_C_4_inside_utils';
const props = defineProps<IProps>();
const emit = defineEmits<IEmits>();
const { handleClick } = useControl(props, emit);
const { componentStyle } = useComponentStyles(props); // Pass props
const { tag, buttonClasses, isDisabled } = useButton(props);
</script>
<style scoped>
.is-disabled {
  opacity: 0.5;
  pointer-events: none;
}
</style>