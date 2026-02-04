<template>
  <button
    class="neon-btn"
    :style="rootStyle"
    @pointerdown="onPointerDown"
    @click="onNativeClick"
    type="button"
    aria-label="Neon Button"
  >
    <span class="line l1"></span>
    <span class="line l2"></span>
    <span class="line l3"></span>
    <span class="line l4"></span>
    <slot>CLICK TO START</slot>
  </button>
</template>
<script setup lang="ts">
import { computed, onMounted, onUnmounted } from 'vue';
type Props = {
  color?: string;                 // 主色（描边/辉光）
  textColor?: string;             // 文案颜色（默认跟随主色 | Hover 变反色）
  reflect?: boolean;              // 是否启用下方倒影
  size?: 'sm' | 'md' | 'lg';      // 预设尺寸
  soundSrc?: string;              // 点击音效（相对站点路径），默认 /static/ClickReveal/sound/02.mp3
  volume?: number;                // 音量 0~1，默认 0.95
}
const props = withDefaults(defineProps<Props>(), {
  color: '#ff6bd6',
  textColor: '',
  reflect: true,
  size: 'lg',
  soundSrc: '/static/ClickReveal/sound/02.mp3',
  volume: 0.95,
});
const emit = defineEmits<{ (e: 'click'): void }>();
const sizeMap = {
  sm: { padY: 10, padX: 14, letter: 2, font: 12 },
  md: { padY: 16, padX: 22, letter: 3, font: 14 },
  lg: { padY: 25, padX: 30, letter: 4, font: 16 },
} as const;
const rootStyle = computed(() => {
  const s = sizeMap[props.size];
  return {
    '--neon': props.color,
    '--text': props.textColor || props.color,
    '--padY': `${s.padY}px`,
    '--padX': `${s.padX}px`,
    '--letter': `${s.letter}px`,
    '--font': `${s.font}px`,
    '--reflect': props.reflect ? 'below 1px linear-gradient(transparent, #0005)' : 'none',
  } as Record<string, string>;
});
/* ---------------- 音效（WebAudio 优先，支持并发） ---------------- */
let audioCtx: AudioContext | null = null;
let buffer: AudioBuffer | null = null;
let gainNode: GainNode | null = null;
// 回退 <audio>，用于不支持 WebAudio 或跨域失败
const htmlAudio = new Audio();
htmlAudio.preload = 'auto';
htmlAudio.src = props.soundSrc;
let suppressClickUntil = 0;
async function prepareBuffer() {
  try {
    if (!audioCtx) audioCtx = new (window.AudioContext || (window as any).webkitAudioContext)();
    const resp = await fetch(props.soundSrc, { cache: 'force-cache' });
    const arr = await resp.arrayBuffer();
    buffer = await audioCtx.decodeAudioData(arr);
    if (!gainNode) {
      gainNode = audioCtx.createGain();
      gainNode.gain.value = Math.min(Math.max(props.volume, 0), 1);
      gainNode.connect(audioCtx.destination);
    }
  } catch (err) {
    // 解码失败则回退至 <audio> 播放
    buffer = null;
    // 控制台提示一次即可
    console.warn('[P_21_C_14] Failed to prepare WebAudio buffer, fallback to <audio>.', err);
  }
}
function playClick() {
  // WebAudio 优先：每次点击创建新的 BufferSource，支持并发
  if (audioCtx && buffer && gainNode) {
    try {
      if (audioCtx.state === 'suspended') audioCtx.resume();
      const src = audioCtx.createBufferSource();
      src.buffer = buffer;
      const g = audioCtx.createGain();
      g.gain.value = Math.min(Math.max(props.volume, 0), 1);
      src.connect(g);
      g.connect(gainNode);
      src.start(0);
      return;
    } catch { /* ignore and fallback */ }
  }
  // 回退方案：克隆 <audio> 节点，避免抢占
  try {
    const a = htmlAudio.cloneNode(true) as HTMLAudioElement;
    a.volume = Math.min(Math.max(props.volume, 0), 1);
    void a.play();
  } catch { /* ignore */ }
}
onMounted(() => {
  // 预解码（不播放）
  prepareBuffer();
});
onUnmounted(() => {
  try { audioCtx?.close(); } catch {}
  audioCtx = null;
  buffer = null;
  gainNode = null;
});
/* ---------------- 点击处理：先播音，再透出 click ---------------- */
function onClick() {
  playClick();
  emit('click');
}

function onPointerDown(e: PointerEvent) {
  if (e.button != null && e.button !== 0) return;
  suppressClickUntil = (typeof performance !== 'undefined' ? performance.now() : Date.now()) + 500;
  onClick();
}

function onNativeClick() {
  const now = typeof performance !== 'undefined' ? performance.now() : Date.now();
  if (now < suppressClickUntil) return;
  onClick();
}
</script>
<style scoped>
@import url('https://fonts.googleapis.com/css2?family=Raleway:wght@400;700&display=swap');
.neon-btn{
  --neon: #ff6bd6;
  --text: var(--neon);
  --padY: 25px;
  --padX: 30px;
  --letter: 4px;
  --font: 16px;
  position: relative;
  display: inline-block;
  padding: var(--padY) var(--padX);
  color: var(--text);
  background: transparent;
  border: none;
  outline: none;
  cursor: pointer;
  text-transform: uppercase;
  letter-spacing: var(--letter);
  font-family: 'Raleway', system-ui, -apple-system, Segoe UI, Roboto, 'Helvetica Neue', Arial, sans-serif;
  font-weight: 700;
  font-size: var(--font);
  overflow: hidden;
  transition: 0.35s ease;
  isolation: isolate;
  -webkit-box-reflect: var(--reflect);
  touch-action: manipulation;
  -webkit-tap-highlight-color: transparent;
  user-select: none;
  -webkit-user-select: none;
}
.neon-btn:hover{
  background: var(--neon);
  color: #050801;
  box-shadow:
    0 0 5px var(--neon),
    0 0 25px var(--neon),
    0 0 50px var(--neon),
    0 0 200px var(--neon);
}
/* 四条动态描边线 */
.neon-btn .line{
  position: absolute;
  display: block;
  pointer-events: none;
}
/* 顶部横线 */
.neon-btn .l1{
  top: 0; left: -100%;
  width: 100%; height: 2px;
  background: linear-gradient(90deg, transparent, var(--neon));
  animation: n1 1.0s linear infinite;
}
@keyframes n1{
  0%   { left: -100%; }
  50%,100% { left: 100%; }
}
/* 右侧竖线 */
.neon-btn .l2{
  top: -100%; right: 0;
  width: 2px; height: 100%;
  background: linear-gradient(180deg, transparent, var(--neon));
  animation: n2 1.0s linear infinite;
  animation-delay: 0.25s;
}
@keyframes n2{
  0%   { top: -100%; }
  50%,100% { top: 100%; }
}
/* 底部横线 */
.neon-btn .l3{
  bottom: 0; right: -100%;
  width: 100%; height: 2px;
  background: linear-gradient(270deg, transparent, var(--neon));
  animation: n3 1.0s linear infinite;
  animation-delay: 0.50s;
}
@keyframes n3{
  0%   { right: -100%; }
  50%,100% { right: 100%; }
}
/* 左侧竖线 */
.neon-btn .l4{
  bottom: -100%; left: 0;
  width: 2px; height: 100%;
  background: linear-gradient(360deg, transparent, var(--neon));
  animation: n4 1.0s linear infinite;
  animation-delay: 0.75s;
}
@keyframes n4{
  0%   { bottom: -100%; }
  50%,100% { bottom: 100%; }
}
</style>
