<template>
  <div :style="containerStyle" class="no-scrollbar">
    <P_6_C_39
      v-for="(gift, index) in displayItems"
      :key="index"
      :giftData="gift ? gift : defaultGift"
      :isSelected="gift ? gift.id === props.selectedGiftId : false"
      :disabled="!gift"
      @click="handleGiftClick"
    />
  </div>
</template>
<script lang="ts" setup>
import { computed } from 'vue';
import { IProps, IEmits, IGift } from './P_6_C_38_inside_Obj';
import { useComponentStyles } from './P_6_C_38_inside_UI';
import { useControl } from './P_6_C_38_control';
import P_6_C_39 from '../P_6_C_39/P_6_C_39.vue';
const props = defineProps<IProps>();
const emit = defineEmits<IEmits>();
// itemWrapperStyle is no longer used for layout but kept for consistency
const { containerStyle, itemWrapperStyle } = useComponentStyles(props);
const { handleGiftClick } = useControl(props, emit);
const TOTAL_SLOTS = 8; // 2 rows of 4 = 8
// Define the default gift data to be used as a placeholder
const defaultGift: IGift = {
  id: 'default-gift',
  name: '',
  price: '',
  imageUrl: '/static/images/P_6/P_6_E_34.png'
};
// ✅ Create a computed array of exactly 8 items for the grid.
// If there aren't enough gifts, the remaining slots will be undefined.
const displayItems = computed(() => {
  const items = Array(TOTAL_SLOTS).fill(undefined);
  for (let i = 0; i < props.gifts.length && i < TOTAL_SLOTS; i++) {
    items[i] = props.gifts[i];
  }
  return items;
});
</script><style scoped>
.no-scrollbar {
  scrollbar-width: none;
  -ms-overflow-style: none;
}
.no-scrollbar::-webkit-scrollbar {
  display: none;
}
</style>