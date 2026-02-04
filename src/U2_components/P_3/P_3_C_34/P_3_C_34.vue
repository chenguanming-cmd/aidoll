<template>
  <div>
    <div v-if="props.displayChapters?.prev2" :style="p3e38Style">
      {{ props.displayChapters.prev2.title }}
    </div>
    
    <div v-if="props.displayChapters?.prev1" :style="p3e37Style" @click="onMove(-1)" class="chapter-interactive">
      {{ props.displayChapters.prev1.title }}
    </div>
    
    <div v-if="props.displayChapters?.current" :style="p3e34Style">
      {{ props.displayChapters.current.title }}
    </div>
    
    <div v-if="props.displayChapters?.next1" :style="p3e35Style" @click="onMove(1)" class="chapter-interactive">
      {{ props.displayChapters.next1.title }}
    </div>
    
    <div v-if="props.displayChapters?.next2" :style="p3e36Style">
      {{ props.displayChapters.next2.title }}
    </div>
 
  </div>
</template>

<script lang="ts" setup>
import { IProps } from './P_3_C_34_inside_Obj';
import { useUI } from './P_3_C_34_inside_UI';

const props = defineProps<IProps>();
const emit = defineEmits(['move']); 

const { p3e34Style, p3e35Style, p3e36Style, p3e37Style, p3e38Style } = useUI();

const onMove = (offset: number) => {
    emit('move', offset);
};
</script>

<style scoped>
.chapter-interactive {
  cursor: pointer;
  transition: transform 0.2s ease, opacity 0.2s ease;
}
.chapter-interactive:hover {
  opacity: 0.8;
  transform: scale(1.05);
}
</style>
