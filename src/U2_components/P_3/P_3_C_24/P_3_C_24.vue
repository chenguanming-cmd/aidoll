<template>
  <Button
    :style="layoutStyle"
    @click="handleSelect"
  >
    {{ text }}
  </Button>
</template>

<script lang="ts" setup>
import { IProps, IEmits } from './P_3_C_24_inside_Obj';
import { useControl } from './P_3_C_24_control';
import { layoutStyle } from './P_3_C_24_inside_UI';
import Button from './P_3_C_24_U7_utils';

const props = defineProps<IProps>();
const emit = defineEmits<IEmits>();

const { text, handleSelect } = useControl(props, emit);
</script>
