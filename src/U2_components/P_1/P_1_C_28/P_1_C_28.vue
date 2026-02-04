// P_1_C_28.vue
<template>
  <el-card 
    shadow="hover" 
    :body-style="cardBodyStyle"
    @click="handleClick"
  >
    <div :style="containerStyle">
      <P_1_C_29 :avatarSrc="props.characterData.avatarSrc" />
      <div :style="infoContainerStyle">
        <P_1_C_30 :name="props.characterData.name" />
        <P_1_C_31 :level="props.characterData.level" />
      </div>
      <P_1_C_32 />
    </div>
  </el-card>
</template>
<script setup lang="ts">
import { ElCard } from 'element-plus';
import P_1_C_29 from '../P_1_C_29/P_1_C_29.vue';
import P_1_C_30 from '../P_1_C_30/P_1_C_30.vue';
import P_1_C_31 from '../P_1_C_31/P_1_C_31.vue';
import P_1_C_32 from '../P_1_C_32/P_1_C_32.vue';
import { useControl } from './P_1_C_28_control';
import { P_1_C_28_Props } from './P_1_C_28_inside_Obj';
import { cardBodyStyle, containerStyle, infoContainerStyle } from './P_1_C_28_inside_UI';
const props = defineProps(P_1_C_28_Props);
const emit = defineEmits(['click']);
const { handleClick } = useControl(props, emit);
</script>
