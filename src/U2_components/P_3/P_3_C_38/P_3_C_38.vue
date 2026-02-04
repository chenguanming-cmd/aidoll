<template>
  <div v-if="props.visible" :class="cardClasses" :style="cardStyle">
    <div :class="headerClass">
      <P_3_C_39 :text="props.questionData.questionText" />
    </div>
    <div :class="bodyClass" :style="bodyStyle">
      <P_3_C_40 
        v-if="props.questionData.options[0]"
        :option-data="props.questionData.options[0]" 
        @optionSelected="handleOptionSelected" 
      />

      <P_3_C_41 
        v-if="props.questionData.options[1]"
        :option-data="props.questionData.options[1]" 
        @optionSelected="handleOptionSelected" 
      />
    </div>
  </div>
</template>
<script lang="ts" setup>
import { IProps, ICardProps } from './P_3_C_38_inside_Obj';
import { useControl } from './P_3_C_38_control';
import { useCardStyles } from './P_3_C_38_inside_UI';
import P_3_C_39 from '../P_3_C_39/P_3_C_39.vue';
import P_3_C_40 from '../P_3_C_40/P_3_C_40.vue';
import P_3_C_41 from '../P_3_C_41/P_3_C_41.vue'; // <-- ADD THIS IMPORT

const props = defineProps<IProps>();
const emit = defineEmits(['optionSelected']);

const cardImplProps: ICardProps = {
  shadow: 'always',
  bodyStyle: { padding: '20px' },
};

const { handleOptionSelected } = useControl(props, emit);
const { 
  cardClasses,
  cardStyle, 
  headerClass, 
  bodyClass, 
  bodyStyle 
} = useCardStyles(cardImplProps);
</script>
