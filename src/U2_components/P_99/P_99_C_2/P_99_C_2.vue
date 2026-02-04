// File: P_99_C_2.vue
<template>
  <div v-if="props.visible" :style="componentStyle">
    <img :src="backgroundImage" :style="imageStyle" alt="底栏2底图" />
    <P_99_C_7 :isSelected="activeTab === 'C7'" />
    <P_99_C_8 :isSelected="activeTab === 'C8'" />
    <P_99_C_9 :isSelected="activeTab === 'C9'" />
    <P_99_C_10 :isSelected="activeTab === 'C10'" />
  </div>
</template>
<script lang="ts" setup>
import { onShow } from '@dcloudio/uni-app'; // ✅ Import uni-app lifecycle hook
import { IProps } from './P_99_C_2_inside_Obj';
import { useControl } from './P_99_C_2_control';
import { useComponentStyles } from './P_99_C_2_inside_UI';
import { useState } from './P_99_C_2_inside_State';
import { updateCurrentRoute } from '../../../U5_router/U5_state'; // ✅ Import the update function
import { backgroundImage } from './P_99_C_2_U6_assets';
import P_99_C_7 from '../P_99_C_7/P_99_C_7.vue';
import P_99_C_8 from '../P_99_C_8/P_99_C_8.vue';
import P_99_C_9 from '../P_99_C_9/P_99_C_9.vue';
import P_99_C_10 from '../P_99_C_10/P_99_C_10.vue';
const props = defineProps<IProps>();
const { activeTab } = useState();
useControl(props);
const { componentStyle, imageStyle } = useComponentStyles(props);
// ✅ Add this lifecycle hook to keep the global route state current
onShow(() => {
  updateCurrentRoute();
});
</script>