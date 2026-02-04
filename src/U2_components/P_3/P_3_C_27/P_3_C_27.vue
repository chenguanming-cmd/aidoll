<template>
  <Button
    :style="layoutStyle"
    :disabled="isDisabled"
    :loading="loading"
    @click="handleSelect"
  >
    <span v-if="loading">Loading...</span>
    <span v-else>{{ text }}</span>
  </Button>
</template>

<script lang="ts" setup>
import { IProps, IEmits } from './P_3_C_27_inside_Obj';
import { useControl } from './P_3_C_27_control';
import { layoutStyle } from './P_3_C_27_inside_UI';
import Button from './P_3_C_27_util';

const props = defineProps<IProps>();
const emit = defineEmits<IEmits>();
const { text, isDisabled, handleSelect } = useControl(props, emit);
</script>