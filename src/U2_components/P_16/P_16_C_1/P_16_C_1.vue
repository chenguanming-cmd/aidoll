<template>
  <div :style="containerStyle">
    <P_16_C_2
      v-for="pkg in props.packages"
      :key="pkg.id"
      :package-data="pkg"
      :is-selected="pkg.id === props.selectedPackageId"
      @select="handleSelect"
    />
  </div>
</template>
<script lang="ts" setup>
import P_16_C_2 from '../P_16_C_2/P_16_C_2.vue';
import { IProps, IEmits } from './P_16_C_1_inside_Obj';
import { useControl } from './P_16_C_1_control';
import { useContainer } from './P_16_C_1_inside_utils';
// [FID_P16_C1_001, FID_P16_C1_002, FID_P16_C1_003]
const props = withDefaults(defineProps<IProps>(), {
  direction: 'vertical',
});
const emit = defineEmits<IEmits>();
const { handleSelect } = useControl(emit);
// [FID_P16_C1_004]
const { containerStyle } = useContainer(props);
</script>