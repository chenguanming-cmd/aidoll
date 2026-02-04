<template>
  <Text
    :style="layoutStyle"
    class="interactive-title"
    @click.stop="handleTextClick"  >
    {{ chapterName }}
  </Text>
</template>

<script lang="ts" setup>
import { IProps } from './P_3_C_19_inside_Obj';
import { useControl } from './P_3_C_19_control';
import { layoutStyle } from './P_3_C_19_inside_UI';
import Text from './P_3_C_19_U7_utils';

const props = defineProps<IProps>();
const { chapterName, handleTextClick } = useControl(props);
</script>

<style scoped>
.interactive-title {
  cursor: pointer;
  transition: opacity 0.2s ease;
}
.interactive-title:hover {
  opacity: 0.8;
}
</style>
