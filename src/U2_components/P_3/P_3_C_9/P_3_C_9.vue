<template>
  <Image
    ref="imageRef"
    :src="props.src"
    :alt="props.alt"
    :style="layoutStyle"
    fit="cover"
  />
</template>

<script lang="ts" setup>
import { ref, onMounted } from 'vue';
import Image from './P_3_C_9_U7_utils';
import { IProps } from './P_3_C_9_inside_Obj';
import { layoutStyle } from './P_3_C_9_inside_UI';
import { playA0006Animation } from '../../../U7_utils/Animate/A0006';

const props = defineProps<IProps>();

// When getting a ref to a component, it's good practice to type it with the component's type
const imageRef = ref<InstanceType<typeof Image> | null>(null);

onMounted(() => {
  if (imageRef.value) {
    const iterations = Math.floor(Math.random() * 2) + 1;
    
    // 💡 THE FIX: Use .value.$el to get the underlying HTML element
    playA0006Animation(imageRef.value.$el, iterations);
  }
});
</script>
