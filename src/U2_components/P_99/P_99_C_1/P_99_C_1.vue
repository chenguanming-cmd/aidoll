// File: P_99_C_1.vue
<template>
  <div v-if="props.visible" :style="containerStyle">
    <img :src="backgroundImage" :style="backgroundImageStyle" alt="Bottom Bar Background" />
    <div :style="childrenContainerStyle">
      <P_99_C_3 :isSelected="activeTab === 'C3'" />
      <P_99_C_4 :isSelected="activeTab === 'C4'" />
      <P_99_C_5 :isSelected="activeTab === 'C5'" />
      <P_99_C_6 :isSelected="activeTab === 'C6'" />
    </div>
  </div>
</template>
<script lang="ts" setup>
import { onShow } from '@dcloudio/uni-app'; // ✅ Import uni-app lifecycle hook
import { IProps } from './P_99_C_1_inside_Obj';
import { useControl } from './P_99_C_1_control';
import { useComponentStyles } from './P_99_C_1_inside_UI';
import { useState } from './P_99_C_1_inside_State';
import { updateCurrentRoute } from '../../../U5_router/U5_state'; // ✅ Import the update function
import { backgroundImage } from './P_99_C_1_U6_assets';
import P_99_C_3 from '../P_99_C_3/P_99_C_3.vue';
import P_99_C_4 from '../P_99_C_4/P_99_C_4.vue';
import P_99_C_5 from '../P_99_C_5/P_99_C_5.vue';
import P_99_C_6 from '../P_99_C_6/P_99_C_6.vue';
const props = defineProps<IProps>();
useControl(props);
const { activeTab } = useState();
const { containerStyle, backgroundImageStyle, childrenContainerStyle } = useComponentStyles(props);
// ✅ Add this lifecycle hook. It will run every time a page containing this component is shown.
onShow(() => {
  updateCurrentRoute();
});
</script>
