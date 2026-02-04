<!-- U2_components/P_6/P_6_C_4/P_6_C_4.vue -->
<template>
  <div :style="containerStyle">
    <!-- 进度条 + 静态心形图标 + 增益提示 -->
    <P_6_C_5 :value="props.affinityPercent" />
    <P_6_C_6 />
    <P_6_C_7
      v-if="props.affinityGained !== undefined"
      :value="props.affinityGained"
    />
  </div>
</template>
<script lang="ts" setup>
import P_6_C_5 from '../P_6_C_5/P_6_C_5.vue';
import P_6_C_6 from '../P_6_C_6/P_6_C_6.vue';
import P_6_C_7 from '../P_6_C_7/P_6_C_7.vue';
import { useUI } from './P_6_C_4_inside_UI';
import { useControl } from './P_6_C_4_control';
import type { IProps } from './P_6_C_4_inside_Obj';
const props = defineProps<IProps>();
/** 触发关卡升级和清零，由父级接管实际状态变更 */
const emit = defineEmits<{
  (e: 'level-up'): void;        // 父级：level++
  (e: 'affinity-reset'): void;  // 父级：affinityPercent = 0
}>();
// 监听 affinityGained，控制本组件透明度 0.2 -> 1
const { isBoostActive } = useControl(props, emit);
const { containerStyle } = useUI(props, isBoostActive);
console.log('[P_6_C_4] mounted, affinity=%d gained=%d', props.affinityPercent, props.affinityGained ?? 0);
</script>
