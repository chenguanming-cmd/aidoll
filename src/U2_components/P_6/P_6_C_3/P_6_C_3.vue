<template>
  <div
    :style="layoutStyle"
    class="level-badge"
    :key="animKey"
    aria-label="level badge"
  >
    <span
      v-for="(ch, i) in chars"
      :key="i"
      class="char"
      :style="{ '--i': i }"
    >
      {{ ch }}
    </span>
  </div>
</template>
<script lang="ts" setup>
import { watch, ref } from 'vue';
import { useControl } from './P_6_C_3_control';
import { useUI } from './P_6_C_3_inside_UI';
import type { IProps } from './P_6_C_3_inside_Obj';
const props = defineProps<IProps>();
const { levelText, chars, animKey } = useControl(props);
const { layoutStyle, toCenter, toOrigin, MOVE_MS } = useUI();
/** 时间线参数（需和 CSS 对齐） */
const RISE_MS = 1000;  // 单字符 keyframes 时长（见 CSS）
const STAGGER = 50;   // 字符的错峰延迟（见 CSS）
const SAFE_PAD = 80;  // 安全缓冲（ms），避免不同设备下动画截断
/** 简易队列：连续升级时依次播放 */
let queue = 0;
let inFlight = false;
/** 等待器 */
const wait = (ms: number) => new Promise<void>(r => setTimeout(r, ms));
/** 播放一次升级动效：居中放大 → 重播字符入场 → 回原位 */
async function playOnce() {
  inFlight = true;
  // 1) 居中 + 放大
  toCenter();
  await wait(MOVE_MS);
  // 2) 在“放大状态”下重新触发字符入场动画
  animKey.value++;
  // 计算本次字符动画总时长（含错峰）
  const totalRise = RISE_MS + Math.max(0, (chars.value.length - 1)) * STAGGER;
  await wait(totalRise + SAFE_PAD);
  // 3) 回到原位与原始大小
  toOrigin();
  await wait(MOVE_MS);
  inFlight = false;
}
/** 监听 level 变化：入队并顺序播放 */
watch(
  () => props.level,
  async (now, old) => {
    if (now === old) return;
    queue++;
    if (inFlight) return;
    while (queue > 0) {
      queue--;
      await playOnce();
    }
  },
  { flush: 'post' }
);
</script>
<style scoped>
/* 子元素做入场动画，容器的定位/缩放用 inline-style 控制 */
/* 与原版相同的字符入场动画 */
.char {
  display: inline-block;
  animation: riseIn 1000ms cubic-bezier(.2,.9,.2,1) both;
  animation-delay: calc(var(--i) * 50ms);
  will-change: transform, opacity;
  text-shadow:
    0 0 6px rgba(255,182,226,0.96),
    0 0 30px rgba(255,182,226,0.40),
    0 0 12px rgba(255, 64,160,0.60),
    0 0 22px rgba(255, 64,160,0.90),
    0 0 38px rgba(255, 64,160,0.88),
    0 0 60px rgba(255, 64,160,1.00);
}
@keyframes riseIn {
  from { transform: translateY(12px) scale(.98); opacity: 0; filter: blur(1px); }
  to   { transform: translateY(0)    scale(1);   opacity: 1; filter: blur(0); }
}
</style>
