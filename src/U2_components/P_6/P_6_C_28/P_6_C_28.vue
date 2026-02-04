<!-- /U2_components/P_6/P_6_C_28/P_6_C_28.vue -->
<template>
  <transition name="p6c28-slide">
    <div v-if="props.visible" :style="containerStyle" class="p6c28">
      <P_6_C_29 @click="handleClose" />
      <!-- 摇杆（点击仅触发文字滚动） -->
      <P_6_C_52
        :disabled="isRolling"
        @pull="onLeverPull"
        :styleOverrides="{
          position: 'absolute',
          left: '395px',
          top: '15px',
          width: '18px',
          height: '150px'
        }"
      />
      <!-- 快捷回复按钮（在按钮区域显示滚动文案） -->
      <P_6_C_30
        v-if="showBtn30"
        :text="btn30FinalText"
        :displayText="isRolling ? rollingText1 : undefined"
        :rolling="isRolling"
        :disabled="isBtn30Disabled"
        @click="(p) => onChildClick('30', p)"
        :class="{ 'neon-effect': isRolling }"
      />
      <P_6_C_31
        v-if="showBtn31"
        :text="btn31FinalText"
        :displayText="isRolling ? rollingText2 : undefined"
        :rolling="isRolling"
        :disabled="isBtn31Disabled"
        @click="(p) => onChildClick('31', p)"
        :class="{ 'neon-effect': isRolling }"
      />
    </div>
  </transition>
</template>
<script lang="ts" setup>
import { ref, computed, watch } from 'vue';
import { IProps as IPropsBase, IEmits } from './P_6_C_28_inside_Obj';
import { useComponentStyles } from './P_6_C_28_inside_UI';
import { useControl } from './P_6_C_28_control';
import P_6_C_29 from '../P_6_C_29/P_6_C_29.vue';
import P_6_C_30 from '../P_6_C_30/P_6_C_30.vue';
import P_6_C_31 from '../P_6_C_31/P_6_C_31.vue';
import P_6_C_52 from '../P_6_C_52/P_6_C_52.vue';
// ① 用户语料：基础候选（User_Chat01）与 M 池（User_Chat02）
//    路径按你项目 U8_config 组织；如有不同，按实际路径调整
// @ts-ignore
import userChat01 from '../../../U8_config/Chat/User/User_Chat01.json';
// @ts-ignore
import userChat02 from '../../../U8_config/Chat/User/User_Chat02.json';
// ② 概率池读取：沿用领域层 D6_3（根据 level 解析池，含 M 概率）
import { D6_3 } from '../../../U9_domain/Chat/D6_3';
type IProps = IPropsBase & {
  rollTick?: number | string | boolean | null;
  titleY?: number; // 兼容旧入参，已不使用
  poolLevel?: number; // 段位（1~10），不传则使用 6
};
const props = defineProps<IProps>();
const emit = defineEmits<IEmits>();
const { containerStyle } = useComponentStyles(props);
const { handleSendMessage, handleClose } = useControl(props, emit);
/* ---------------------- 本地状态 ---------------------- */
// 本地覆盖 options（不修改父入参），摇杆抽取后写入
const localOptions = ref<string[] | null>(null);
// 文本滚轮（按钮区域显示的滚动文案）
const isRolling = ref(false);
const rollingText1 = ref('');
const rollingText2 = ref('');
const ROLL_MS = 2000; // 与原 DURATION_MS 一致
const STEP_MS = 60;
// 滚动区仅作“动画占位”，真正落地在滚动结束时从 localOptions 注入
// 滚动区占位动画：滚动真实语料（01 与 02 合并）
const rollingCorpus = computed(() => {
  const l1 = normList(userChat01)
  const l2 = normList(userChat02)
  const merged = [...l1, ...l2].filter(Boolean)
  return merged.length ? merged : ['…']
})
let rollTimer: number | null = null;
/* ---------------------- 工具函数 ---------------------- */
function normList(jsonLike: any): string[] {
  if (!jsonLike) return [];
  if (Array.isArray(jsonLike)) return jsonLike.map(x => (typeof x === 'string' ? x : x?.text)).filter(Boolean);
  if (Array.isArray(jsonLike.items)) return jsonLike.items.map((x: any) => (typeof x === 'string' ? x : x?.text)).filter(Boolean);
  return [];
}
function pickRandom<T>(arr: T[]): T { return arr[Math.floor(Math.random() * arr.length)]; }
function drawTwoTextsWithM(level: number | undefined): [string, string] {
  const list01 = normList(userChat01);
  const list02 = normList(userChat02);
  if (list01.length === 0 && list02.length === 0) return ['…','…'];
  // 先从 01 池取两条
  const a = (list01.length ? pickRandom(list01) : pickRandom(list02));
  let b = (list01.length ? pickRandom(list01) : pickRandom(list02));
  for (let i = 0; i < 6 && b === a; i++) b = (list01.length ? pickRandom(list01) : pickRandom(list02));
  // 读取 M 概率
  let mProb = 0;
  try {
    const lv = Number(level ?? 6) || 6;
    const execRes: any = (D6_3 as any)?.exec?.(lv);
    const pool = execRes?.pool;
    mProb = Math.max(0, Math.min(1, Number(pool?.M ?? 0)));
  } catch (e) { /* 静默兜底 */ }
  // 以 mProb 概率用 02 池替换其中一个槽位
  if (list02.length > 0 && Math.random() < mProb) {
    const slot = Math.random() < 0.5 ? 0 : 1;
    const mText = pickRandom(list02);
    return slot === 0 ? [mText, b] : [a, mText];
  }
  return [a, b];
}
/* ---------------------- 抽取流程（滚动动效） ---------------------- */
function startRolling() {
  if (rollTimer) { clearInterval(rollTimer); rollTimer = null; }
  isRolling.value = true;
  const t0 = performance.now();
  rollTimer = window.setInterval(() => {
    const now = performance.now();
    rollingText1.value = rollingCorpus.value[(Math.random() * rollingCorpus.value.length) | 0];
    rollingText2.value = rollingCorpus.value[(Math.random() * rollingCorpus.value.length) | 0];
    if (now - t0 >= ROLL_MS) {
      // ★ 动效结束：生成两条最终文案（含 M 概率替换），并写入 localOptions
      const [t1, t2] = drawTwoTextsWithM(props.poolLevel);
      localOptions.value = [t1, t2];
      rollingText1.value = t1;
      rollingText2.value = t2;
      isRolling.value = false;
      if (rollTimer) { clearInterval(rollTimer); rollTimer = null; }
    }
  }, STEP_MS);
}
/* ---------------------- 按钮与显示 ---------------------- */
const clicked = ref<null | '30' | '31'>(null);
const btn30FinalText = computed(() => clicked.value === '30'
  ? 'Sent☑️'
  : (localOptions.value?.[0] ?? (Array.isArray(props.options) ? props.options[0] : '') ?? '')
);
const btn31FinalText = computed(() => clicked.value === '31'
  ? 'Sent☑️'
  : (localOptions.value?.[1] ?? (Array.isArray(props.options) ? props.options[1] : '') ?? '')
);
const isBtn30Disabled = computed(() => props.disabled === true || clicked.value === '30' || isRolling.value);
const isBtn31Disabled = computed(() => props.disabled === true || clicked.value === '31' || isRolling.value);
// 按钮始终显示（不依赖 props.options 是否存在）
const showBtn30 = computed(() => clicked.value !== '31');
const showBtn31 = computed(() => clicked.value !== '30');
function onChildClick(which: '30' | '31', payload: { text: string }) {
  if (props.disabled === true || isRolling.value) return;
  clicked.value = which; handleSendMessage(payload.text);
}
/* 角色回复落地后复位 */
watch(() => props.lastMessageType, (t) => {
  if (t === 'character' && clicked.value) clicked.value = null;
});
/* ---------------------- 触发入口 ---------------------- */
watch(() => [props.visible, props.rollTick] as const, ([vis]) => {
  if (vis) {
    startRolling();
    clicked.value = null;
  }
}, { immediate: true });
// 摇杆触发：仅控制文字滚动
function onLeverPull() {
  if (isRolling.value) return;
  startRolling();
}
</script>
<style scoped>
/* 过渡（保留） */
.p6c28-slide-enter-from,
.p6c28-slide-leave-to { transform: translateY(100%); opacity: 0; }
.p6c28-slide-enter-to,
.p6c28-slide-leave-from { transform: translateY(0); opacity: 1; }
.p6c28-slide-enter-active,
.p6c28-slide-leave-active { transition: transform 1000ms ease, opacity 1000ms ease; }
@media (prefers-reduced-motion: reduce) {
  .p6c28-slide-enter-active,
  .p6c28-slide-leave-active { transition: none; }
}
/* ---------- 霓虹动画效果（保留，作用于按钮） ---------- */
@property --angle {
  syntax: "<angle>";
  initial-value: 0deg;
  inherits: false;
}
@property --glowColor {
  syntax: "<color>";
  initial-value: #FF69B4;
  inherits: false;
}
@keyframes rotate {
  0% { --angle: 0deg; --glowColor: #FF69B4; }
  100% { --angle: 360deg; --glowColor: #FF69B4; }
}
.p6c28 :deep(.neon-effect)::before,
.p6c28 :deep(.neon-effect)::after {
  content: "";
  display: block;
  position: absolute;
  inset: 0;
  pointer-events: none;
  border-radius: 15px; /* 或改为 inherit 以适配按钮组件圆角 */
  background-image: conic-gradient(
      from var(--angle) at 50% 50%,
      rgba(0,0,0,0) 0%,
      rgba(0,0,0,0) 33%,
      var(--glowColor) 50%,
      rgba(0,0,0,0) 66%,
      rgba(0,0,0,0) 100%
  );
  animation: rotate 2s infinite linear;
  z-index: -1; /* 放到按钮内容之下 */
}
.p6c28 :deep(.neon-effect)::before { filter: blur(50px); }
</style>
