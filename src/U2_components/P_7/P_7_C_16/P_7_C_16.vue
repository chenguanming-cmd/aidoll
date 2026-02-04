<template>
  <div :style="componentStyle" :class="cardClasses" @click="handleClick">
    <div :style="props.bodyStyle" :class="props.bodyClass">
      <slot>
        <P_7_C_17 v-if="props.cardData" :image-url="props.cardData.imageUrl" />
        <P_7_C_18 v-if="props.cardData" :title="props.cardData.title" />
      </slot>
    </div>
  </div>
</template>
<script lang="ts" setup>
import { IProps, IEmits } from './P_7_C_16_inside_Obj';
import { useControl } from './P_7_C_16_control';
import { useComponentStyles } from './P_7_C_16_inside_UI';
import { useCard } from './P_7_C_16_inside_utils';
// MODIFIED: Importing the new components
import P_7_C_17 from '../P_7_C_17/P_7_C_17.vue';
import P_7_C_18 from '../P_7_C_18/P_7_C_18.vue';
const props = defineProps<IProps>();
const emit = defineEmits<IEmits>();
const { handleClick } = useControl(props, emit);
const { componentStyle } = useComponentStyles(props);
const { cardClasses } = useCard(props);
</script>

<style scoped>
@keyframes p7-card-shake {
  0% { transform: translateX(0); }
  12% { transform: translateX(-6px); }
  28% { transform: translateX(6px); }
  44% { transform: translateX(-4px); }
  60% { transform: translateX(4px); }
  76% { transform: translateX(-2px); }
  92% { transform: translateX(2px); }
  100% { transform: translateX(0); }
}

.is-shaking {
  animation: p7-card-shake 380ms ease-in-out;
}
</style>
