<template>
  <Text :style="layoutStyle">
    {{ playerName }}
  </Text>
</template>

<script lang="ts" setup>
import { IProps } from './P_3_C_22_inside_Obj';
import { useControl } from './P_3_C_22_control';
import { layoutStyle } from './P_3_C_22_inside_UI';
import Text from './P_3_C_22_U7_utils';

const props = defineProps<IProps>();

const { playerName } = useControl(props);
</script>
