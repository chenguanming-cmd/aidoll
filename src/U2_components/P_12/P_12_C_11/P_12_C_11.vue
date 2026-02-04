<template>
  <div v-if="props.itemData" :style="componentStyle" @click="handleClick">
    <div :style="avatarContainerStyle">
        <img
          :src="props.itemData.src"
          :alt="`Avatar ${props.itemData.id}`"
          :style="imageStyle"
        />
    </div>
    <P_12_C_12
      v-if="!props.itemData.isPurchased && props.itemData.priceData"
      :price-data="props.itemData.priceData"
    />
  </div>
  <div v-else :style="[componentStyle, avatarContainerStyle, { backgroundColor: 'black' }]"></div>
</template>
<script lang="ts" setup>
import P_12_C_12 from '../P_12_C_12/P_12_C_12.vue'; // 价格浮层
import { IProps } from './P_12_C_11_inside_Obj';
import { useControl } from './P_12_C_11_control';
import { useComponentStyles } from './P_12_C_11_inside_UI';
const props = defineProps<IProps>();
const emit = defineEmits(['select', 'purchase']);
const { handleClick } = useControl(props, emit);
const { componentStyle, avatarContainerStyle, imageStyle } = useComponentStyles(props);
</script>