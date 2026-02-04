<template>
  <div :style="containerStyle" class="chat-root">
    <!-- 给滚动容器多加一个类：mask-top （首选方案） -->
    <div ref="scrollContainerRef" class="scroll-container mask-top">
      <!-- 兜底方案：一个不拦截点击的粘顶条（仅在不支持 mask 的内核里显示） -->
      <div class="top-overlay-fallback" aria-hidden="true"></div>
      <div class="message-list">
        <div v-for="message in messages" :key="message.id">
          <P_6_C_13 v-if="message.type === 'character'" :message="message" :isNewest="isEntering(message.id)" />
          <P_6_C_14 v-else-if="message.type === 'user'" :message="message" :isNewest="isEntering(message.id)" />
        </div>
        <div v-if="isTyping" class="typing-row" key="typing-row">
          <div class="typing-bubble">
            <span class="dot-pulse" aria-hidden="true"></span>
          </div>
        </div>
        <div ref="bottomAnchor" class="bottom-anchor"></div>
      </div>
    </div>
  </div>
</template>
<script lang="ts" setup>
import { watch, nextTick, computed, onMounted, ref } from 'vue';
import { useControl } from './P_6_C_12_control';
import { useUI } from './P_6_C_12_inside_UI';
import { useInternalState } from './P_6_C_12_inside_State';
import type { IProps } from './P_6_C_12_inside_Obj';
import P_6_C_13 from '../P_6_C_13/P_6_C_13.vue';
import P_6_C_14 from '../P_6_C_14/P_6_C_14.vue';
const props = defineProps<IProps>();
const { containerStyle } = useUI();
const { bottomAnchor } = useInternalState();
const { messages } = useControl(props);
const scrollContainerRef = ref<HTMLDivElement | null>(null);
const isTyping = computed(() => !!props.isTyping);

const enteringIds = ref<Set<number>>(new Set());
const ENTER_ANIM_MS = 420;
function markEntering(ids: number[]) {
  if (!ids.length) return;
  const next = new Set(enteringIds.value);
  for (const id of ids) next.add(id);
  enteringIds.value = next;
  for (const id of ids) {
    window.setTimeout(() => {
      const after = new Set(enteringIds.value);
      after.delete(id);
      enteringIds.value = after;
    }, ENTER_ANIM_MS);
  }
}
function isEntering(id: number) {
  return enteringIds.value.has(id);
}

const scrollToBottom = async () => {
  await nextTick();
  bottomAnchor.value?.scrollIntoView({ behavior: 'auto', block: 'end' });
};
onMounted(() => { scrollToBottom(); });
watch(
  () => props.messages.length,
  (len, oldLen) => {
    if (len > oldLen) {
      const added = props.messages.slice(oldLen).map((m) => m.id);
      markEntering(added);
    }
    scrollToBottom();
  }
);
watch(messages, () => { scrollToBottom(); }, { deep: true });
watch(isTyping, () => { scrollToBottom(); });
</script>
<style scoped>
:root{
  /* 顶部渐隐高度（随你改 64/96/120） */
  --fade-top-height: 72px;
  /* 底部是否也轻微渐隐（0 关闭） */
  --fade-bottom-height: 0px;
}
/* 保底：让外层成为“真实背景”的承载者（若你的背景设在这层，OK） */
.chat-root{
  position: relative;
}
/* 滚动容器（若你的背景设在这一层也没问题） */
.scroll-container {
  height: 100%;
  overflow-y: auto;
  overflow-x: hidden;
  -webkit-overflow-scrolling: touch;
  scrollbar-width: thin;
  scrollbar-color: rgba(150, 150, 150, 0.5) transparent;
  position: relative; /* 某些内核对 mask 更稳 */
  background-color: transparent;
}
/* ✨首选：把“渐隐遮罩”加在滚动容器本身（露出下面真实背景） */
.mask-top{
  /* 标准语法 */
  mask-image: linear-gradient(
    to bottom,
    rgba(0,0,0,0) 0,
    rgba(0,0,0,1) var(--fade-top-height),
    rgba(0,0,0,1) calc(100% - var(--fade-bottom-height)),
    rgba(0,0,0,0) 100%
  );
  mask-repeat: no-repeat;
  mask-size: 100% 100%;
  /* WebKit 前缀（iOS/Safari/WebView） */
  -webkit-mask-image: linear-gradient(
    to bottom,
    rgba(0,0,0,0) 0,
    rgba(0,0,0,1) var(--fade-top-height),
    rgba(0,0,0,1) calc(100% - var(--fade-bottom-height)),
    rgba(0,0,0,0) 100%
  );
  -webkit-mask-repeat: no-repeat;
  -webkit-mask-size: 100% 100%;
}
/* 🛟 兜底：极少数内核不支持 mask。用粘顶覆盖条模拟“露出背景”的效果。
   技巧：让这条覆盖条继承父背景（背景图/渐变/纯色），并用 background-attachment:local
   使其和内容同速滚动；叠加一个顶部到透明的渐变，达到同等观感。
*/
@supports not (mask-image: linear-gradient(#000,#0000)) {
  .top-overlay-fallback{
    position: sticky;
    top: 0; left: 0; right: 0;
    height: var(--fade-top-height);
    pointer-events: none;  /* 不挡点击 */
    z-index: 2;
    /* 继承外层背景（无论你把背景放 containerStyle 还是 .scroll-container 都能继承到） */
    background: inherit;
    background-attachment: local;   /* 跟随滚动内容 */
    background-origin: content-box;
    /* 叠加一层从上到下的透明渐变做“淡出” */
    /* 多重背景：第一层渐变、第二层继承背景；用 background-blend-mode 融合 */
    background-image:
      linear-gradient(to bottom, rgba(255,255,255,1), rgba(255,255,255,0)),
      inherit;
    background-blend-mode: destination-out, normal;
    /* ↑ destination-out 兼容性一般，但大多现代内核可用。
       如果你发现这一行在目标环境无效，把它删掉，
       并改用下面的 mask 替代（很多内核其实已经支持 -webkit-mask） */
    -webkit-mask-image: linear-gradient(to bottom, #000, transparent);
  }
}
/* 内容区 */
.message-list { padding: 10px; display: flex; flex-direction: column; gap: 10px; }
.message-list > div { display: flex; }
.bottom-anchor { height: 1px; }
/* 打字中气泡 */
.typing-row { display: flex; align-items: center; position: relative; z-index: 5; }
.typing-bubble {
  display: inline-flex; align-items: center; justify-content: center;
  gap: 4px; padding: 8px 12px;
  border-radius: 14px 14px 14px 0;
  background: transparent; min-height: 26px;
}
/* dot-pulse（白色三点） */
.dot-pulse{ position: relative; left:-9999px; width:10px; height:10px; border-radius:5px; background:#fff; color:#fff; box-shadow:9999px 0 0 -5px; animation:dot-pulse 1.5s infinite linear; animation-delay:.25s; }
.dot-pulse::before, .dot-pulse::after{ content:""; display:inline-block; position:absolute; top:0; width:10px; height:10px; border-radius:5px; background:#fff; color:#fff; }
.dot-pulse::before{ box-shadow:9984px 0 0 -5px; animation:dot-pulse-before 1.5s infinite linear; }
.dot-pulse::after{ box-shadow:10014px 0 0 -5px; animation:dot-pulse-after 1.5s infinite linear; animation-delay:.5s; }
@keyframes dot-pulse-before{0%{box-shadow:9984px 0 0 -5px;}30%{box-shadow:9984px 0 0 2px;}60%,100%{box-shadow:9984px 0 0 -5px;}}
@keyframes dot-pulse{0%{box-shadow:9999px 0 0 -5px;}30%{box-shadow:9999px 0 0 2px;}60%,100%{box-shadow:9999px 0 0 -5px;}}
@keyframes dot-pulse-after{0%{box-shadow:10014px 0 0 -5px;}30%{box-shadow:10014px 0 0 2px;}60%,100%{box-shadow:10014px 0 0 -5px;}}
</style>
