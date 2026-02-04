<script lang="ts" setup>
import { computed, watch, ref, nextTick } from 'vue';
import { useState } from './P_6_C_18_inside_State';
import { useComponentStyles } from './P_6_C_18_inside_UI';
import { useControl } from './P_6_C_18_control';
import type { IEmits } from './P_6_C_18_inside_Obj';
import type { IProps } from './P_6_C_18_inside_Obj';
import P_6_C_19 from '../P_6_C_19/P_6_C_19.vue';
import P_6_C_20 from '../P_6_C_20/P_6_C_20.vue';
import P_6_C_21 from '../P_6_C_21/P_6_C_21.vue';
import P_6_C_22 from '../P_6_C_22/P_6_C_22.vue';
const props = defineProps<IProps>();
const emit = defineEmits<IEmits>();
const state = useState();
const { containerStyle, backgroundStyle } = useComponentStyles();
const { send, openMenu, openQuick } = useControl(emit, state);
// 子输入框实例：用于发送后自动聚焦
const inputRef = ref<{ focus: () => void } | null>(null);
const focusInput = () => inputRef.value?.focus?.();
// 按钮禁用逻辑：有字可点、无字禁用
const hasText = computed(() => (state.text.value ?? '').trim().length > 0);
// 回车/按钮发送后延时聚焦，避开 IME 与 key 事件的抢焦
const focusAfterSend = async () => {
  await nextTick();
  requestAnimationFrame(() => {
    focusInput();
    setTimeout(focusInput, 50); // 移动端/WebView 兜底
  });
};
// 回车发送（来自子组件的 @enter）
const onPressEnter = () => {
  if (hasText.value) {
    send();
    // state.text.value = ''; // 如需发送后清空，放开这行
    focusInput();
    console.log('[P_6_C_18] onPressEnter -> send + focus');
  }
};
// 点击发送按钮
const sendAndFocus = () => {
  send();
  // 若需发送后清空输入，放开下一行：
  // state.text.value = '';
  focusAfterSend();
};
watch(hasText, (nv) => {
  console.log('[P_6_C_18] send button disabled =', !nv, '(hasText =', nv, ')');
});
</script>
<template>
  <div :style="containerStyle">
    <div :style="backgroundStyle"></div>
    <!-- 输入框：监听 @enter 以支持回车发送 -->
    <P_6_C_19
      ref="inputRef"
      v-model="state.text.value"
      placeholder="Chat enter here"
      @enter="onPressEnter"
    />
    <!-- 发送按钮：发送后自动聚焦输入框 -->
    <P_6_C_20
      :currentText="state.text.value"
      :disabled="!hasText"
      @click="sendAndFocus"
    />
    <!-- 礼物面板显隐由父级控制透传到子组件，子组件冒泡 toggle 到父级 -->
    <P_6_C_21
      :giftPanelVisible="props.giftPanelVisible"
      @toggleGiftPanel="(p) => emit('toggleGiftPanel', p)"
    />
    <P_6_C_22 @click="openQuick" />
  </div>
</template>
