<template>
  <div v-if="props.visible" :style="alertStyle">
    {{ textContent }}
  </div>
</template>

<script lang="ts" setup>
import { IProps } from './P_3_C_36_inside_Obj';
import { useUI } from './P_3_C_36_inside_UI';

const props = defineProps<IProps>();
const { alertStyle, textContent } = useUI(props);

</script>
