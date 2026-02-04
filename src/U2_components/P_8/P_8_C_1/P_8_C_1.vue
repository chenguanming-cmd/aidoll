<template>
  <div :style="componentStyle" :class="cardClasses">
    <div v-if="$slots.header || header" :class="['card-header', headerClass]">
      <slot name="header">{{ header }}</slot>
    </div>
    <div :class="['card-body', bodyClass]" :style="bodyStyle">
      <div v-if="loading" class="loading-state">
        <p>Loading...</p>
      </div>
      <div v-else-if="!characterData" class="empty-state">
        <p>No character selected.</p>
      </div>
      <div v-else class="character-content">
        <P_8_C_2 :imageUrl="characterData.imageUrl" />
        <P_8_C_3 :name="characterData.name" />
        <P_8_C_4 :affinityLevel="characterData.favorabilityLevel" />
        <P_8_C_5 :biography="characterData.bio" />
        <P_8_C_6 :quantity="characterData.gifts.length" />
        <P_8_C_7 :affinityValue="characterData.favorability.currentPoints" />
      </div>
    </div>
    <div v-if="$slots.footer || footer" :class="['card-footer', footerClass]">
      <slot name="footer">{{ footer }}</slot>
    </div>
  </div>
</template>
<script lang="ts" setup>
import { IProps } from './P_8_C_1_inside_Obj';
import { useControl } from './P_8_C_1_control';
import { useComponentStyles } from './P_8_C_1_inside_UI';
import { useCard } from './P_8_C_1_inside_utils';
import P_8_C_2 from '../P_8_C_2/P_8_C_2.vue';
import P_8_C_3 from '../P_8_C_3/P_8_C_3.vue';
import P_8_C_4 from '../P_8_C_4/P_8_C_4.vue';
import P_8_C_5 from '../P_8_C_5/P_8_C_5.vue';
import P_8_C_6 from '../P_8_C_6/P_8_C_6.vue';
import P_8_C_7 from '../P_8_C_7/P_8_C_7.vue';
const props = defineProps<IProps>();
const emit = defineEmits([]);
useControl(props, emit);
const { componentStyle } = useComponentStyles(props);
const { cardClasses } = useCard(props);
</script>
<style scoped>
.card-body {
  padding: 20px;
}
.loading-state, .empty-state {
  display: flex;
  justify-content: center;
  align-items: center;
  height: 100%;
  color: #888;
}
.character-content {
  position: relative;
  width: 100%;
  height: 100%;
}
.card-footer {
  padding: 18px 20px;
  border-top: 1px solid #e4e7ed;
  box-sizing: border-box;
}
</style>