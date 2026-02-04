<template>
  <div :style="containerStyle">
    <img
      v-if="props.imageUrl && !hasError"
      :src="props.imageUrl"
      :style="imageStyle"
      @error="handleError"
    />
    <div v-else :style="imageStyle" class="placeholder"></div>
  </div>
</template>
<script lang="ts" setup>
import { ref } from 'vue';
import { IProps } from './P_7_C_17_inside_Obj';
import { useComponentStyles } from './P_7_C_17_inside_UI';
const props = defineProps<IProps>();
const { containerStyle, imageStyle } = useComponentStyles(props);
const hasError = ref(false);
const handleError = () => {
  hasError.value = true;
};
</script>
<style scoped>
.placeholder {
  width: 100%;
  height: 100%;
  background-color: #000000;
}
</style>