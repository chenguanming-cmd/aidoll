<template>
  <img
    v-if="props.itemData && props.itemData.src"
    :src="props.itemData.src"
    :style="componentStyle"
    alt="System Avatar"
    @click="handleClick"
  />
  <div v-else :style="componentStyle"></div>
</template>
<script lang="ts" setup>
// 注意：useUserStore 在此处未被使用，可以移除以保持代码整洁
 import { useUserStore } from '../../../U4_stores/user'; 
import { IProps, IEmits } from './P_12_C_9_inside_Obj';
import { useControl } from './P_12_C_9_control';
import { useComponentStyles } from './P_12_C_9_inside_UI';
const props = defineProps<IProps>();
const emit = defineEmits<IEmits>();
const { handleClick } = useControl(props, emit);
const { componentStyle } = useComponentStyles(props);
</script>