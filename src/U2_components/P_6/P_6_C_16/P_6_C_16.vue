<template>
  <div
    v-if="visible"
    class="typing-bubble"
    :style="bubbleStyle"
    :class="{ 'as-button': !!text, 'is-disabled': !!text && disabled }"
    :aria-disabled="!!text && disabled"
    @click="onClick"
  >
    <template v-if="text">
      <span class="option-text">{{ sent ? 'Sent☑️' : text }}</span>
    </template>
    <span v-else class="dot-pulse"></span>
  </div>
</template><script lang="ts" setup>
import { computed, onMounted, watch } from 'vue';
interface Props {
  visible?: boolean;
  scale?: number;
  zIndex?: number;
  text?: string;
  disabled?: boolean;
  sent?: boolean;
}
const props = defineProps<Props>();
const emit = defineEmits(['click', 'update-disabled', 'update-sent']);
const visible = computed(() => props.visible !== false);
const bubbleStyle = computed(() => ({
  transform: `scale(${props.scale ?? 1})`,
  zIndex: props.zIndex ?? 3,
}));
const onClick = () => {
  console.log('[P_6_C_16] click received, text =', props.text, 'disabled =', props.disabled, 'sent =', props.sent);
  if (!props.text) return;
  if (props.disabled) return;
  // 发出事件通知父组件禁用按钮和设置 sent
  emit('update-disabled', true); // 禁用按钮
  emit('update-sent', true);      // 显示 Sent☑️
  // 设置1秒后解锁选项
  setTimeout(() => {
    emit('update-disabled', false); // 解锁按钮
  }, 1000); // 1秒后解锁按钮
};
onMounted(() => {
  console.group('[P_6_C_16] mounted');
  console.log('mode =', props.text ? 'button' : 'typing');
  console.log('text =', props.text, 'disabled =', props.disabled, 'sent =', props.sent);
  console.groupEnd();
});
watch(() => props.disabled, (n, o) => {
  console.log('[P_6_C_16] disabled:', o, '->', n);
});
watch(() => props.sent, (n, o) => {
  console.log('[P_6_C_16] sent:', o, '->', n);
});
</script>
<style scoped>
.typing-bubble{
  position: relative;
  align-self: flex-start;
  max-width: 340px;
  padding: 10px 14px;
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: 15px 15px 15px 0px;
  background: transparent;
  border: 0;
  pointer-events: none;
}
.typing-bubble.as-button{ pointer-events: auto; cursor: pointer; }
.typing-bubble.is-disabled{ opacity: .6; pointer-events: none; cursor: default; }
.option-text{ color: #fff; font-size: 16px; }
.dot-pulse{ position: relative; left: -9999px; width: 10px; height: 10px; border-radius: 5px; background-color: #fff; color: #fff; box-shadow: 9999px 0 0 -5px; animation: dot-pulse 1.5s infinite linear; animation-delay: .25s; }
.dot-pulse::before,.dot-pulse::after{ content:""; display:inline-block; position:absolute; top:0; width:10px; height:10px; border-radius:5px; background-color:#fff; color:#fff; }
.dot-pulse::before{ box-shadow: 9984px 0 0 -5px; animation: dot-pulse-before 1.5s infinite linear; animation-delay:0s; }
.dot-pulse::after{ box-shadow: 10014px 0 0 -5px; animation: dot-pulse-after 1.5s infinite linear; animation-delay:.5s; }
@keyframes dot-pulse-before{ 0%{box-shadow:9984px 0 0 -5px} 30%{box-shadow:9984px 0 0 2px} 60%,100%{box-shadow:9984px 0 0 -5px} }
@keyframes dot-pulse{ 0%{box-shadow:9999px 0 0 -5px} 30%{box-shadow:9999px 0 0 2px} 60%,100%{box-shadow:9999px 0 0 -5px} }
@keyframes dot-pulse-after{ 0%{box-shadow:10014px 0 0 -5px} 30%{box-shadow:10014px 0 0 2px} 60%,100%{box-shadow:10014px 0 0 -5px} }
</style>
