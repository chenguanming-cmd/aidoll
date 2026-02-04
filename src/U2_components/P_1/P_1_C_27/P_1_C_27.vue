// P_1_C_27.vue
<template>
  <el-scrollbar>
    <div v-if="hasCharacters" :style="listStyle">
      <P_1_C_28
        v-for="character in props.characters"
        :key="character.id"
        :characterData="character"
        @click="handleSelectCharacter(character.id)"
      />
      </div>
    <div v-else :style="emptyTextStyle">
      Empty here,try sweet travel now!
    </div>  </el-scrollbar>
</template>
<script setup lang="ts">
import { ElScrollbar } from 'element-plus';
import P_1_C_28 from '../P_1_C_28/P_1_C_28.vue';
import { useControl } from './P_1_C_27_control';
import { P_1_C_27_Props } from './P_1_C_27_inside_Obj';
import { listStyle, emptyTextStyle } from './P_1_C_27_inside_UI';
const props = defineProps(P_1_C_27_Props);
const emit = defineEmits(['select-character', 'view-all-click']);
const { 
  hasCharacters,
  handleSelectCharacter, 
  handleViewAllClick 
} = useControl(props, emit);
</script>