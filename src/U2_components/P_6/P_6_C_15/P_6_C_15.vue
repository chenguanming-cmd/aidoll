<template>
  <div :style="containerStyle">
    <P_6_C_16
      v-for="(option, index) in options"
      :key="index"
      :text="option"
      :disabled="locked"
      :sent="sent"
      @click="handleOptionClickInP6C15(option)"
      @update-disabled="locked = $event"
      @update-sent="sent = $event"
    />
    <P_6_C_17
      :text="opt2Text"
      :disabled="opt2Disabled"
      :sent="opt2Sent"
      @update-disabled="val => (opt2Disabled = val)"
      @update-sent="val => (opt2Sent = val)"
      @click="({ text }) => doSomething(text)"
    />
  </div>
</template>
<script lang="ts" setup>
import { ref, watch, onMounted } from 'vue';
import { useControl } from './P_6_C_15_control';
import { useUI } from './P_6_C_15_inside_UI';
import P_6_C_16 from '../P_6_C_16/P_6_C_16.vue';
import P_6_C_17 from '../P_6_C_17/P_6_C_17.vue';
import type { IProps } from './P_6_C_15_inside_Obj';
// 宏：无需从 'vue' 显式导入 defineProps/defineEmits
const props = defineProps<IProps>();
const emit = defineEmits<{
  (e: 'select-option', text: string): void;
}>();
const { containerStyle } = useUI();
const { options /*, handleOptionClick*/ } = useControl(props, emit);
// 选项一（列表按钮）状态
const locked = ref(false);
const sent = ref(false);
// 选项二（独立按钮）状态与文案
const opt2Text = ref('Option B');
const opt2Disabled = ref(false);
const opt2Sent = ref(false);
/**
 * 列表按钮点击：把选择上抛，并立即本地禁用/显示 Sent。
 * 注意：真正的复位由子组件通过 @update-* 回传（1s 后自动解锁）；
 * 如需兜底（防止子组件未回传），可开启 fallback 定时器。
 */
const handleOptionClickInP6C15 = (optionText: string) => {
  if (locked.value) {
    console.warn('[P_6_C_15] blocked by locked state');
    return;
  }
  emit('select-option', optionText);
  // 立即本地置为禁用 + Sent，确保视觉及时
  locked.value = true;
  sent.value = true;
  // —— 兜底（默认关闭）：若担心子组件没发回 update-*，可打开这个定时器 —— //
  // setTimeout(() => {
  //   locked.value = false;
  //   sent.value = false;
  // }, 1500);
};
/**
 * 独立按钮点击：同样上抛，并立即本地禁用+Sent；
 * 复位仍以子组件回传为准（P_6_C_17点击后会 emit update-*）。
 */
const doSomething = (text: string) => {
  if (opt2Disabled.value) {
    console.warn('[P_6_C_15] Option2 blocked by disabled state');
    return;
  }
  emit('select-option', text);
  // 立即本地置为禁用 + Sent（子组件也会立刻回传一次 update-*）
  opt2Disabled.value = true;
  opt2Sent.value = true;
  // —— 兜底（默认关闭） —— //
  // setTimeout(() => {
  //   opt2Disabled.value = false;
  //   opt2Sent.value = false;
  // }, 1500);
};
// 初次挂载：日志与初始锁定同步
onMounted(() => {
  console.group('[P_6_C_15] mounted');
  console.log('locked (prop) =', props.locked);
  console.log('options (length) =', options.value?.length);
  console.groupEnd();
});
// 父级传入的 locked 变化时，同步两个按钮的禁用态
watch(
  () => props.locked,
  (n) => {
    console.log('[P_6_C_15] props.locked ->', n);
    locked.value = !!n;
    opt2Disabled.value = !!n;
  },
  { immediate: true }
);
</script>