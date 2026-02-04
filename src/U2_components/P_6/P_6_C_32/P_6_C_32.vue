<template>
  <transition name="p6-panel-slide">
    <div v-if="props.visible" :style="panelStyle">
      <P_6_C_33 :count="props.receivedGiftCount" />
      <P_6_C_37 :value="selectedGiftAffinity" />
      <P_6_C_38
        :gifts="props.gifts"
        :selectedGiftId="state.selectedGiftId"
        @selectGift="handleGiftSelect"
      />
      <button :style="sendButtonStyle" @click="handleSendGift">
        Give
      </button>
    </div>
  </transition>
</template>

<script lang="ts" setup>
import { computed } from 'vue';
import { IProps, IEmits } from './P_6_C_32_inside_Obj';
import { useState } from './P_6_C_32_inside_State';
import { useComponentStyles } from './P_6_C_32_inside_UI';
import { useControl } from './P_6_C_32_control';
import P_6_C_33 from '../P_6_C_33/P_6_C_33.vue';
import P_6_C_37 from '../P_6_C_37/P_6_C_37.vue';
import P_6_C_38 from '../P_6_C_38/P_6_C_38.vue';

const props = defineProps<IProps>();
const emit = defineEmits<IEmits>();
const state = useState();
const { panelStyle, sendButtonStyle } = useComponentStyles(props);
const { handleGiftSelect, handleSendGift } = useControl(state, props, emit);

const selectedGift = computed(() =>
  props.gifts.find(gift => gift.id === state.selectedGiftId)
);
const selectedGiftAffinity = computed(() =>
  selectedGift.value ? selectedGift.value.affinityValue : undefined
);
</script>

<style scoped>
.p6-panel-slide-enter-from,
.p6-panel-slide-leave-to {
  transform: translateY(100%);
  opacity: 0;
}
.p6-panel-slide-enter-to,
.p6-panel-slide-leave-from {
  transform: translateY(0);
  opacity: 1;
}
.p6-panel-slide-enter-active,
.p6-panel-slide-leave-active {
  transition: transform 420ms ease, opacity 420ms ease;
}
@media (prefers-reduced-motion: reduce) {
  .p6-panel-slide-enter-active,
  .p6-panel-slide-leave-active {
    transition: none;
  }
}
</style>
