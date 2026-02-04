<template>
  <div :style="maskStyle" aria-hidden="true" />
</template>
<script lang="ts" setup>
import type { IProps } from './P_6_C_47_inside_Obj';
import { useState } from './P_6_C_47_inside_State';
import { useUI } from './P_6_C_47_inside_UI';
import { useControl } from './P_6_C_47_control';
const props = defineProps<IProps>();
const state = useState();                 // isBoostActive
const { maskStyle } = useUI(props, state);
useControl(props, state);                 // 触发 2s boost
</script>
