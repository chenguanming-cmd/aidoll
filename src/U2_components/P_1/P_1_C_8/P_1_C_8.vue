<template>
  <div :class="cardClasses" @click="handleClick">
    <div :style="bodyStyle">
      <P_1_C_9 />
      <P_1_C_10 />
      <div :style="usernameStyle">{{ username }}</div>
      <img 
        v-if="vipIconSrc"
        :src="vipIconSrc" 
        :style="vipIconStyle" 
        alt="VIP Status" 
      />
    </div>
  </div>
</template>
<script setup lang="ts">
import { computed, onMounted } from 'vue';
import { useControl } from './P_1_C_8_control';
import { useCard } from './P_1_C_8_U7_utils';
import { useComponentStyles } from './P_1_C_8_inside_UI';
import { useUserStore } from '@/U4_stores/user'; // 指向新的 Store 路径
import { vipIconPath, goldVipIconPath } from './P_1_C_8_U6_assets';
import P_1_C_9 from '../P_1_C_9/P_1_C_9.vue';
import P_1_C_10 from '../P_1_C_10/P_1_C_10.vue';
import { propsDefinition, emitsDefinition } from './P_1_C_8_inside_Obj';
const props = defineProps(propsDefinition);
const emit = defineEmits(emitsDefinition);
const { handleClick } = useControl(props, emit);
const { cardClasses, bodyStyle } = useCard({ shadow: 'never', bodyStyle: { padding: '0px' } });
const { usernameStyle, vipIconStyle } = useComponentStyles();
// Store 集成
const userStore = useUserStore();
// [FID_P1_C8_001] 从 Store 获取用户名
const username = computed(() => userStore.profile?.username || 'Guest');
// [FID_P1_C8_002] 根据 Store 中的 vipLevel 计算图标路径
const vipIconSrc = computed(() => {
  const level = userStore.profile?.vipLevel;
  if (level === 'gold') return goldVipIconPath;
  if (level === 'regular') return vipIconPath;
  return null;
});
onMounted(() => {
  // 触发 Store Action 去调用 API
  userStore.fetchUserData();
});
</script>
