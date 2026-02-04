<template>
  <Card v-if="props.visible">
    <template #header>
      <P_3_C_22 :playerName="props.playerName" />
    </template>
    <div v-for="option in props.options" :key="option.id" @click="handleChoice(option.id)">
      <P_3_C_23 v-if="option.type === 'dialogue'" :option="option" />
      <P_3_C_24 v-if="option.type === 'nonsense'" :option="option" />
    </div>
  </Card>
</template>

<script lang="ts" setup>
// 说明：defineProps/defineEmits 为编译器宏，无需从 vue 显式导入
import { IProps, IEmits } from './P_3_C_21_inside_Obj';
import { useControl } from './P_3_C_21_control';
import Card from './P_3_C_21_U7_utils';
import P_3_C_22 from '../P_3_C_22/P_3_C_22.vue';
import P_3_C_23 from '../P_3_C_23/P_3_C_23.vue';
import P_3_C_24 from '../P_3_C_24/P_3_C_24.vue';

const props = defineProps<IProps>();
const emit = defineEmits<IEmits>();

const { handleChoice } = useControl(props, emit);
</script>
