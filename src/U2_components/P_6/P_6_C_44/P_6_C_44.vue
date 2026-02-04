<template>
  <div :style="containerStyle">
    <P_6_C_45
      v-for="(emoji, index) in displayItems"
      :key="index"
      :emojiData="emoji"
      @click="handleEmojiClick"
    />
  </div>
</template>
<script lang="ts" setup>
import { computed } from 'vue';
import { IProps, IEmits } from './P_6_C_44_inside_Obj';
import { useComponentStyles } from './P_6_C_44_inside_UI';
import { useControl } from './P_6_C_44_control';
import P_6_C_45 from '../P_6_C_45/P_6_C_45.vue';
import { useViewportScaler } from '../../../U7_utils/Z_1';
const { pageStyle } = useViewportScaler(440, 956);
const props = defineProps<IProps>();
const emit = defineEmits<IEmits>();
const { containerStyle } = useComponentStyles(props);
const { handleEmojiClick } = useControl(props, emit);
const TOTAL_SLOTS = 28;
// Create an array of exactly 28 items.
// Fill it with real emoji data, and the rest with `undefined`
// so that P_6_C_45 will show its default image.
const displayItems = computed(() => {
  const items = Array(TOTAL_SLOTS).fill(undefined);
  for (let i = 0; i < props.emojis.length && i < TOTAL_SLOTS; i++) {
    items[i] = props.emojis[i];
  }
  return items;
});
</script>