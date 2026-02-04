<template>
  <component :is="tag" :class="textClasses" :style="layoutStyle">
    {{ characterName }}
  </component>
</template>
<script setup lang="ts">
import { computed } from 'vue';
import { useControl } from './P_1_C_11_control';
import { useUI } from './P_1_C_11_inside_UI';
import { propsDefinition } from './P_1_C_11_inside_Obj';
import { useCharactersStore } from '@/U4_stores/characters';
const props = defineProps(propsDefinition);
const { textClasses } = useControl(props);
const { layoutStyle } = useUI();
const charactersStore = useCharactersStore();
// [FID_P1_C11_001]
// 响应式更新：当 C_25 更新 Store 时，这里自动变化
const characterName = computed(() => charactersStore.activeCarouselCharacter.name);
</script>