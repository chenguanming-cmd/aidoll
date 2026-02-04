<template>
  <div :style="componentStyle">
    {{ props.label }}
  </div>
</template>

<script lang="ts" setup>
import { IProps } from './P_11_C_8_inside_Obj';
import { useControl } from './P_11_C_8_control';
import { useComponentStyles } from './P_11_C_8_inside_UI';

const props = withDefaults(defineProps<IProps>(), {
  label: 'Rarity',
});

useControl(props);
const { componentStyle } = useComponentStyles(props);
</script>
