<template>
  <div :style="componentStyle" @click="handleClick">
    {{ textContent }}
  </div>
</template>

<script lang="ts" setup>
import { IProps, IEmits } from './P_10_C_7_inside_Obj';
import { useControl } from './P_10_C_7_control';
import { useComponentStyles, useComponentData } from './P_10_C_7_inside_UI';

const props = withDefaults(defineProps<IProps>(), {
  active: false,
});

const emit = defineEmits<IEmits>();
const { componentStyle } = useComponentStyles(props);
const { textContent } = useComponentData(props);
const { handleClick } = useControl(props, emit);
</script>
