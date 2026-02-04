<template>
  <div 
    id="P_21_E_1" 
    class="game-element"
    :style="{ backgroundImage: `url(${imagePath || placeholderImage})` }"
  ></div>
</template>
<script lang="ts" setup>
defineProps<{ imagePath: string | null }>();
const placeholderImage = 'https://placehold.co/440x956/333/666?text=Base+Image';
</script>
<style scoped>
#P_21_E_1 {
  left: 0px;
  top: 0px;
  width: 100%;
  height: 100%;
  z-index: 1;
  background-color: #333;
  background-size: cover;
  transition: background-image 0.5s ease-in-out;
}
</style>
