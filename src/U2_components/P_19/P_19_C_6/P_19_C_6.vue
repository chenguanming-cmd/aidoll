<template>
  <div 
    v-if="props.visible" 
    :style="layoutStyle" 
    @click="handleClick" 
    class="image-button-container"
  >
    <img
      :src="iconPath"
      alt="Close Button"
      style="width: 100%; height: 100%; object-fit: contain;"
    />
  </div>
</template>
<script lang="ts" setup>
import { IProps } from './P_19_C_6_inside_Obj';
import { useControl } from './P_19_C_6_control';
import { useComponentStyles } from './P_19_C_6_inside_UI';
import { iconPath } from './P_19_C_6_U6_assets';
const props = withDefaults(defineProps<IProps>(), {
  visible: true,
  disabled: false,
});
const emit = defineEmits(['close']);
const { layoutStyle } = useComponentStyles(props);
const { handleClick } = useControl(props, emit);
</script>
<style scoped>
.image-button-container {
  cursor: pointer;
}
.image-button-container.is-disabled {
  cursor: not-allowed;
  opacity: 0.6;
}
</style>
